# AI Reflection

## 1. How AI was used across the tasks

- **Task 1 - Version control and application:** Used AI/Codex to draft API route boilerplate and the initial README outline, then to help diagnose PostgreSQL rejecting ticket creation. I reviewed and changed the generated code; the database sequence and `ticket_number` default are in `db/init.sql`, and the API routes are in `src/server.js`.
- **Task 2 - Docker:** Used AI to draft the initial Dockerfile and Compose boilerplate and to troubleshoot Docker startup or container issues. I reviewed the configuration and tested `docker compose up --build`, container status, and ticket creation.
- **Task 3 - Azure VM and networking:** Used AI to troubleshoot VM region selection and draft initial cloud-init data. I selected the subscription region myself, reviewed the cloud-init before applying it, configured SSH key access, and verified the static IP and Nginx page.
- **Task 4 - Azure Storage:** Used AI to interpret Azure authorization/upload errors. I then checked the role assignment, container privacy, and storage configuration, and performed the upload and download verification myself.
- **Task 5 - Infrastructure as Code:** Used AI to understand Bicep concepts and draft the structure in `infra/task5/main.bicep`. I reviewed the generated resources, supplied the SSH public key, and ran the build and deployment.
- **Task 6 - CI/CD:** Used AI to help structure `.github/workflows/deploy.yml`, including validation, artifact upload, VM deployment, and health verification. I created and reviewed the secrets, ran the workflow, and checked the pipeline and deployed endpoint.
- **Task 7 - SRE:** Used AI to help draft the monitoring and alert procedure. I reviewed `monitoring/prometheus.yml` and `monitoring/alerts.yml`, deployed the stack, and verified the containers, probe target, and alert rule.

- I have also included an AI Usage clasue on each task.md file

## 2. Tools and workflow

- **AI tools:** Codex for code/configuration drafting and troubleshooting; 

- **Manual and infrastructure tools:** Git/GitHub, npm/Node.js, Docker and Docker Compose, PostgreSQL/`psql`, `curl`, Azure Portal, Azure Cloud Shell, Azure CLI, Bicep, GitHub Actions, Nginx, Prometheus, Alertmanager, and Grafana.

- I did not use agents/sub agents like GSD

- **Actual workflow:** 
I worked task by task from the goals in `docs/task-1.md` through `docs/task-7.md`. For each task I inspected or created the relevant files, used AI for a draft or diagnosis, independently reviewed and corrected the result, ran the smallest applicable build/test/deployment check, and used screenshots or command output as evidence. I then committed and pushed the verified changes.

## 3. Example of AI improving the work

**Prompt:** “PostgreSQL rejects ticket creation because `ticket_number` is required but no client value is supplied. How should an existing table generate stable queue identifiers?”

AI suggested moving identifier generation to the database with a sequence and default expression rather than trusting the API client. I verified and adapted the SQL, and it now appears in `db/init.sql` as `queue_ticket_number_seq` plus a `Q-0001`-style default. I then reran ticket creation and `PATCH` tests instead of accepting the suggestion without testing.

## 4. Example of incomplete or unsafe AI output

AI suggested Azure authorization fixes for Task 4 without clearly stating that a newly assigned Storage Blob role can take time to propagate. My first upload attempt then still failed with authorization. I caught this by inspecting the actual Azure error, confirming the role assignment and private container, and retrying after propagation rather than changing permissions more broadly.

## 5. Two decisions made without AI

- **Using Azure for every cloud task:** Azure was a deliberate choice because I already used Microsoft Azure and could use the student subscription, Cloud Shell, VM, Blob Storage, Bicep, and GitHub Actions as one coherent environment.
- **Making the API use only anonymous operational fields:** I chose not to add names, contact details, diagnoses, or clinical records. This was based on the queue's purpose and the need to reduce privacy risk, and it is why `db/init.sql` stores only queue/status data.

## 6. One part I would struggle to defend

The database credentials in `docker-compose.yml` are hard-coded for the containerized local/development setup. They are predictable and repeated in the Compose configuration, so I would not defend that pattern as a production secret-management solution. 