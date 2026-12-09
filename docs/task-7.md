# Task 7 — Site Reliability Engineering
The task: Implementing basic SRE principles by monitoring and ensuring the reliability of the deployed web application.

## My implementation
# Monitoring setup

The deployment starts a private monitoring stack on the Azure VM:

- Prometheus probes the API every 15 seconds.
- Blackbox Exporter checks that `http://api:3000/health` returns HTTP 200.
- Grafana has Prometheus automatically provisioned as its data source.
- Alertmanager receives Prometheus alert events.

Prometheus, Alertmanager, and Grafana bind only to `127.0.0.1` on the VM. This avoids exposing administration tools publicly. They can be accessed securely with an SSH tunnel when required.

## Critical alert

`ClinicQueueApiDown` fires at **critical** severity when the health probe has failed continuously for one minute


## Incident response procedure

1. Confirm the failing alert and note its start time.
2. Check the VM service state: `docker compose ps` in `/opt/clinic-queue-board`.
3. Inspect API logs: `docker compose logs --tail=100 api`.
4. Inspect database logs: `docker compose logs --tail=100 db`.
5. Redeploy by re-running the GitHub Actions workflow, or restart the affected service with `docker compose up -d --build`.
6. Confirm `/health` returns HTTP 200 and verify the alert clears.
7. Record root cause and follow-up action.

## Evidence

1. `docs/evidence/task-7-monitoring-containers.png` — `docker compose -f monitoring/docker-compose.yml ps` on the VM.
2. `docs/evidence/task-7-prometheus-target-up.png` — Prometheus target page showing the API probe as UP.
3. `docs/evidence/task-7-prometheus-alert-rule.png` — the `ClinicQueueApiDown` rule.
4. `docs/evidence/task-7-monitoring-containers-running.png`  

## AI usage I used AI tto set up Alert 
I used AI tto set up Alert procedure. I reviewed the configuration, deployed the stack through the CI/CD workflow, checked the running containers and health probe, and reviewed the alert rule myself.

## Actual time spent

1 hour
