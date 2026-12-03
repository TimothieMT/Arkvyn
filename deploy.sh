#!/bin/bash
# deploy.sh  Wird auf dem Hetzner Server ausgeführt
# Einmalig ausführbar machen: chmod +x deploy.sh
#
# Ablauf: Build in dist/ → Kopie nach releases/<zeitstempel> → Symlink "live" atomar umschalten.
# nginx liefert immer "live" aus, daher gibt es während des Builds keine 404 und
# ein fehlgeschlagener Build lässt die Seite unberührt.
#
# Rollback auf ein älteres Release:
#   cd /var/www/arkvyn && ln -sfn releases/<name> live.tmp && mv -Tf live.tmp live

set -euo pipefail

APP_DIR="/var/www/arkvyn"
REPO="git@github.com:TimothieMT/Arkvyn.git"
RELEASES_DIR="$APP_DIR/releases"
LIVE_LINK="$APP_DIR/live"
NGINX_SITE="/etc/nginx/sites-enabled/arkvyn"
KEEP_RELEASES=3

echo "==> Repo klonen / aktualisieren..."
if [ -d "$APP_DIR/.git" ]; then
  cd "$APP_DIR" && git pull
else
  git clone "$REPO" "$APP_DIR"
  cd "$APP_DIR"
fi

echo "==> Frontend-Abhängigkeiten installieren & bauen..."
npm ci
npm run build

echo "==> Backend-Abhängigkeiten installieren..."
cd "$APP_DIR/backend"
npm ci --omit=dev
cd "$APP_DIR"

echo "==> Neues Release anlegen..."
RELEASE="$RELEASES_DIR/$(date +%Y%m%d-%H%M%S)"
mkdir -p "$RELEASES_DIR"
cp -a "$APP_DIR/dist" "$RELEASE"
# Liste der eigenen Assets dieses Builds (liegt neben dem Release, wird nicht ausgeliefert)
find "$RELEASE/assets" -maxdepth 1 -type f -printf '%f\n' > "$RELEASE.assets"

# Assets des vorherigen Builds übernehmen: Besucher mit offenem Tab laden sonst
# nachgeladene Chunks ins Leere. Nur der direkte Vorgänger, damit nichts endlos wächst.
PREV="$(readlink -f "$LIVE_LINK" 2>/dev/null || true)"
if [ -n "$PREV" ] && [ -f "$PREV.assets" ]; then
  while IFS= read -r f; do
    if [ -f "$PREV/assets/$f" ] && [ ! -e "$RELEASE/assets/$f" ]; then
      cp -a "$PREV/assets/$f" "$RELEASE/assets/"
    fi
  done < "$PREV.assets"
fi

echo "==> Nginx-Konfiguration prüfen & installieren..."
NGINX_BACKUP="$(mktemp)"
HAD_SITE=false
if [ -f "$NGINX_SITE" ]; then
  cp "$NGINX_SITE" "$NGINX_BACKUP"
  HAD_SITE=true
fi
cp "$APP_DIR/nginx.conf" "$NGINX_SITE"
if ! nginx -t; then
  echo "❌ nginx -t fehlgeschlagen  alte Konfiguration wird wiederhergestellt, Deploy abgebrochen."
  if [ "$HAD_SITE" = true ]; then cp "$NGINX_BACKUP" "$NGINX_SITE"; else rm -f "$NGINX_SITE"; fi
  rm -f "$NGINX_BACKUP"
  exit 1
fi
rm -f "$NGINX_BACKUP"

echo "==> Release live schalten..."
ln -sfn "$RELEASE" "$LIVE_LINK.tmp"
mv -Tf "$LIVE_LINK.tmp" "$LIVE_LINK"
echo "   live → $RELEASE"

echo "==> Alte Releases aufräumen (behalte $KEEP_RELEASES)..."
CURRENT="$(readlink -f "$LIVE_LINK")"
for d in $(ls -1d "$RELEASES_DIR"/*/ | sed 's#/$##' | sort -r | tail -n +$((KEEP_RELEASES + 1))); do
  if [ "$d" != "$CURRENT" ]; then
    rm -rf "$d" "$d.assets"
  fi
done

echo "==> .env Datei prüfen..."
if [ ! -f "$APP_DIR/backend/.env" ]; then
  echo "⚠️  WARNUNG: $APP_DIR/backend/.env fehlt! GMAIL_USER und GMAIL_APP_PASSWORD müssen gesetzt sein."
  echo "   Erstelle die Datei manuell: nano $APP_DIR/backend/.env"
fi

echo "==> PM2 Backend starten / neustarten..."
pm2 startOrRestart ecosystem.config.cjs --env production
pm2 save

echo "==> PM2 Status:"
pm2 list

echo "==> Backend Health-Check..."
# Bis zu 15 s warten: Der SMTP-Verify beim Start dauert ein paar Sekunden.
code=000
for _ in $(seq 1 15); do
  code="$(curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:3001/api/health || true)"
  [ "$code" = "200" ] && break
  sleep 1
done
case "$code" in
  200) echo " ✅ Backend erreichbar, SMTP verifiziert" ;;
  503) echo " ⚠️  Backend läuft, aber SMTP-Verbindung nicht verifiziert  prüfe backend/.env und: pm2 logs arkvyn-backend" ;;
  *)   echo " ❌ Backend NICHT erreichbar (HTTP $code)  prüfe: pm2 logs arkvyn-backend" ;;
esac

echo "==> Nginx neu laden..."
sudo systemctl reload nginx

echo ""
echo "✅ Deployment abgeschlossen!"
