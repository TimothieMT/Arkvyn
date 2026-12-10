import ServicePage from './ServicePage'

export default function DevopsInfrastruktur() {
  return (
    <ServicePage
      metaTitle="DevOps & Infrastruktur: Docker, Kubernetes, CI/CD | Arkvyn"
      metaDescription="DevOps vom Freelancer: Docker, Kubernetes, CI/CD mit GitLab und Hosting bei Hetzner. Zuverlässige Deployments und automatisierte Workflows, deutschlandweit."
      canonical="https://arkvyn.de/devops-infrastruktur"
      eyebrow="DevOps & Infrastruktur"
      h1={<>DevOps & Infrastruktur: <span className="text-soft">zuverlässige Deployments</span> und automatisierte Pipelines</>}
      intro="Software nützt erst etwas, wenn sie läuft. Ich sorge dafür, dass Ihre Anwendung zuverlässig in Betrieb geht und jedes Deployment gleich abläuft. Dafür nutze ich Docker-Container, automatisierte CI/CD-Pipelines und eine Infrastruktur, die auch dann weiterläuft, wenn ein Server ausfällt."
      serviceName="DevOps & Infrastruktur"
      serviceDescription="DevOps-Beratung und Umsetzung: Docker, Kubernetes, CI/CD-Pipelines mit GitLab und TeamCity, Hosting auf Hetzner und AWS, Cloudflare, Monitoring und hochverfügbare Setups, für Entwicklungsteams und Unternehmen deutschlandweit."
      relatedLinks={[
        { to: '/backend-entwicklung', label: 'Backend & Datenarchitektur' },
        { to: '/full-stack-entwicklung', label: 'Full-Stack-Entwicklung' },
        { to: '/website-wartung', label: 'Website-Wartung & Betreuung' },
        { to: '/software-modernisierung', label: 'Software-Modernisierung' },
      ]}
      sections={[
        {
          h2: 'Von manuellen Deployments zur automatisierten Pipeline',
          paragraphs: [
            'Viele Teams deployen noch von Hand. Jemand kopiert den Code per SSH auf den Server, startet die Dienste neu und hofft, dass alles läuft. Das geht lange gut. Irgendwann schlägt ein Deployment fehl, niemand weiß warum, und welcher Stand zuletzt gesichert wurde, ist auch unklar.',
            'Mit einer CI/CD-Pipeline durchläuft jede Code-Änderung automatisch Tests, Build und Deployment. Fehler fallen sofort auf, ein Rollback dauert Sekunden, und das Team hat wieder mehr Zeit für die Entwicklung.',
          ],
        },
        {
          h2: 'Leistungen im DevOps-Bereich',
          paragraphs: [],
          bullets: [
            'Docker-Containerisierung bestehender Anwendungen',
            'Setups mit Docker Compose oder Kubernetes, je nach Größe des Systems',
            'CI/CD-Pipelines mit GitLab CI, TeamCity oder Bitbucket Pipelines',
            'Hochverfügbarkeit mit Load Balancer und Failover über mehrere Server',
            'Infrastruktur auf Hetzner Cloud, günstig und DSGVO-konform in deutschen Rechenzentren',
            'Cloudflare vor der Anwendung: DNS, WAF und DDoS-Schutz',
            'Reverse Proxy mit Nginx oder Caddy: SSL, HTTP/2, Caching',
            'Monitoring und Alerting für Logs, Uptime und Performance',
            'Automatisierte Backups und Disaster-Recovery-Konzepte',
            'Lasttests vor dem Launch und Runbooks für den Ernstfall',
            'Betrieb selbst gehosteter Dienste wie Redis, Qdrant, n8n oder KI-Modelle',
          ],
        },
        {
          h2: 'Werkzeuge und Technologien',
          paragraphs: [
            'Mit diesen Werkzeugen arbeite ich im Betrieb. Viele davon setze ich aktuell täglich in einem KI-Projekt ein.',
          ],
          bullets: [
            'Container: Docker, Docker Compose, Kubernetes',
            'Edge und Netzwerk: Cloudflare, Hetzner Load Balancer, Caddy, Nginx',
            'Hochverfügbarkeit: Redis Sentinel, Standby-Instanzen, Failover zwischen Servern',
            'CI/CD: GitLab CI, TeamCity, Bitbucket Pipelines, Makefiles und Shell-Scripts',
            'Monitoring: Sentry, Uptime Kuma, Grafana, Prometheus-Metriken',
            'Backups: externer Speicher wie Backblaze B2, dokumentierte Wiederherstellung',
            'Tests: Lasttests mit k6, End-to-End-Tests gegen die Produktivumgebung',
            'Sicherheit: TLS und mTLS, Rate-Limiting, Secret-Scans mit gitleaks',
            'Selbst betrieben: Redis, Qdrant, n8n, Ollama, Whisper',
            'Verwaltete Dienste: Supabase, AWS (S3, CDN), Cloudflare',
          ],
        },
        {
          h2: 'Hosting in Deutschland: DSGVO-konform und günstig',
          paragraphs: [
            'Meistens empfehle ich Hetzner Cloud, einen deutschen Anbieter mit Rechenzentren in Nürnberg, Falkenstein und Helsinki. Die Daten bleiben in der EU, die Latenz für Nutzer in Deutschland ist niedrig, und bei vergleichbarer Leistung zahlen Sie deutlich weniger als bei AWS oder Azure.',
            'Wenn ein Projekt international genutzt wird oder bestimmte Cloud-Dienste braucht (S3, CDN, Serverless), nehme ich AWS oder Cloudflare für diese Teile dazu.',
          ],
        },
        {
          h2: 'Praxisbeispiel: KI-App auf zwei Servern',
          paragraphs: [
            'Für eine KI-Chat-App betreibe ich ein hochverfügbares Setup. Der Verkehr läuft über Cloudflare und einen Hetzner Load Balancer auf zwei Server, auf denen Caddy, die API und die Website mit Docker Compose laufen. Beide Server arbeiten gleichzeitig. Redis ist über Sentinel abgesichert, und die Vektordatenbank Qdrant hat eine Standby-Kopie auf dem zweiten Server.',
            'Kubernetes kommt dabei nicht zum Einsatz, zwei Server mit Compose reichen für diese Größe aus. Selbst betrieben werden dort auch n8n für die Hintergrundabläufe und die Modelle für Embeddings und Spracherkennung.',
            'Überwacht wird das System mit Sentry, Uptime Kuma und Grafana. Backups gehen zu Backblaze B2, Lasttests laufen mit k6, und für Ausfälle gibt es Runbooks, zum Beispiel für den Verlust eines Servers oder die Wiederherstellung aus dem Backup.',
          ],
        },
        {
          h2: 'Praxisbeispiel: Deployment dieser Website',
          paragraphs: [
            'Es geht auch kleiner. Diese Website läuft auf einem einzelnen Hetzner VPS. Nginx arbeitet als Reverse Proxy, PM2 hält den Node.js-Prozess im Backend am Laufen, und deployt wird per Shell-Script aus dem Git-Repository, ohne Ausfallzeit.',
            'Welche Größe passt, hängt vom Projekt ab. Für Systeme mit vielen Services und stark schwankender Last baue ich auch mit Kubernetes.',
          ],
        },
      ]}
    />
  )
}
