# Task 6 : CI/CD Pipeline with Azure Integration
 Creating a CI/CD pipeline that deploys the clinic queue board application to Azure VM created in task 3

## My Implementation

I implemented a GitHub Actions workflow at [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml). It runs when code is pushed to the `main` branch and can also be started manually using `workflow_dispatch`.


## defining the stages in the pipeline
Push to main
  → validate Node.js source
  → package a versioned .tar.gz artifact
  → upload artifact to private Azure Blob Storage
  → copy artifact to Azure VM over SSH
  → Docker Compose builds and starts the application
  → Nginx exposes the API through /api/
  → health check verifies the deployment

dence` Azure Blob Storage ns secret; no storag 
The workflow signs in to Azure with a service principal that has the **Virtual Machine Contributor** role scoped only to the Task 3 resource group. It uses Azure VM Run Command to instruct the VM to download the artifact, extract it into `/opt/clinic-queue-board`, and run:


# Security Designs

- Docker Compose starts the Node.js API and PostgreSQL database. The API is bound to `127.0.0.1:3000`, so it is not directly public.                                                                         
- SSH access remains restricted by the Task 3 Azure Network Security Group to my public IP
### 4. Nginx and verification

The workflow installs the repository Nginx configuration and reloads Nginx after validating it. Nginx forwards requests from `/api/` to the private API and exposes a direct `/health` check.

## Required GitHub Actions secrets

| Secret | Purpose |
|---|---|
| `AZURE_VM_HOST` | Azure VM public IP address |
| `AZURE_CREDENTIALS` | Azure service-principal JSON scoped to VM deployment |
| `AZURE_STORAGE_ACCOUNT` | Azure Storage account name |
| `AZURE_STORAGE_CONTAINER` | Private artifact container name |
| `AZURE_STORAGE_SAS_TOKEN` |  token used for artifact upload and VM retrieval |

## Evidence/Screenshots
1. `docs/evidence/setup_secrets.png` — GitHub secrets list with values hidden.
2. `docs/evidence/pipeline_success.png` — successful GitHub Actions workflow run.
3. `docs/evidence/pipeline_workflow.png`  - successful workflow run

                                 
## Result

> The GitHub Actions pipeline completed successfully, uploaded the versioned artifact to Azure Blob Storage, and deployed the Clinic Queue Board to the Azure VM. The deployed API responded successfully at `/health`.

## AI usage 

I used to help structure the GitHub Actions workflow configuration. I reviewed the workflow and deployment configuration, created the GitHub secrets myself, ran the pipeline myself, and verified the uploaded artifact and deployed health endpoint myself.

## Actual time spent

- 35 minutes
