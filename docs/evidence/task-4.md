# Task 4: Cloud Storage and Networking
- the task: create a secure cloud storage, upload a file, Set appropriate access permissions


## My Implementation
- I used Microsoft Azure , I set up a storage account `clinicqueue2026cbd` choosing my initially created resource group the chose Azureblob storage then created a container `task4-evidence`


## Security Decsion s I made/chose
-  One the blob container is private , I also ensured key access is disabled. 
- I then assigned myself a Storage blob Data contributor role 

## CLI upload and retrieval test 
 - I utilised Cloud Shell with Microsft Entra authentication
 
STORAGE_ACCOUNT=clinicqueue2026cbd
CONTAINER=task4-evidence


## Challenges faced
- Here I did not encounter any challenge

## Evidence/ Screenshots

  - Upload evidence :  `docs/evidence/upload_evidence.png`                        
  - Storage Blob download verification: `docs/evidence/storage_blob_download_verification.png`                
- Private container: `docs/evidence/private_container.png`  

## AI usage
I had an error when trying to upload, I used AI to help understand the authorization error.The reason was the role assignment had not yet propagated.

## Time spent 
- 3o minutes

