# Task 5 : Infra as Code
The task:  Using a tool to define and deploy cloud resources including a vm instance, networking components and security configurations

## My Implementation/ My choice
- I chose Azure Bicep
My reason being I was using MS Azure to host my cloud enviromnet already. Bicep allowed me to define the infrastructe into one readable file(main.bicep) then I deployed it directly to my Azure shell  witohut installing additional stuff/dependencies to my computer. 

# What is in the Bicep template
 It creates an Ubuntu VM, virtual network ,subnet and static public IP. It also has the cloud init commands  to initialize Nginx automatically

 # Evidence/ Screenshots
- Bicep install on Azure SHELL terminal :  `docs/evidence/bicep_install.png`                      
- Iac resource group: `docs/evidence/iac_resource_group.png`              
- Deployment Preview: `docs/evidence/deployment_preview.png`
- Deployment Success: `docs/evidence/deployment_success.png`

- Deployment Success: `docs/  evidence/provision_succeeded.png`
                              
                               # AI usage
 I used AI to understand Azure bicep  concepts and also to structure the Bicep template. I also reviewed the template and then researched on how to test the deployment before deploying and hthen generated my own public SSH key.
 

 # time spent
 I spent around 40 miinutes on this task


