# Task 3: Cloud Infrastructure
The task involved deploying a vm in cloud with secure SSH, astatic public address and cloud-init configuration and a customised Nginx lading page
 

## My implementation -what I chose and used

- I chose Microsoft Azure and used my Student suubscription. 
- I set the resource group   `rg-clinic-queue-dev`, a virtual machine named  `vm-clinic-queue-dev`
- I chose region-India South Central(the eligible location for my student subscription)
- Before creating the VM, I created a cloud-init YAML script in Azure’s Advanced tab under Custom data.
- chose this Operating system: Ubuntu Server 24.04 LTS
- and set the VM size
- for Web server this: Nginx

## Infrastructure design
 - How this works: someone using the intenret reaches the public IP which then sends traffic to the Ubuntu virtual machine. Then this allows for the HTTP traffic to Nginx but ensure SSH access is restricted to my IP aaddress

 ## Security design/choices and how it configured
 - for access I used an SSHkey instead of password
 - port 22 is restricted to my current IP address
 - ensured postgreSQL and node.js ports are not exposed publicly yes

 ## Challenges I faced here
 I discovered that with my student subscrition, I could only use India South region yet most times I am used to Europe- West. I checked this on my account policy.

 ## AI usage
 I used AI to resolve the error i keep getting with the region selection. I also used it to generate the custom data that I added to the advanced tab when creating a virtual machine. I audited it first before pasting it there.

 ## time spent
 I spent around 2 hours to also reactivate my student subscription and implement everything


## Evidence/screenshots
- Nginx served the customized landing-page HTML to Ubuntu VM : `docs/evidence/task-3-nginx-local-response.png`          
- Azure Setup :  `docs/evidence/Azure_setup.png`
- Static Public Ip: `docs/evidence/static_public_ip.png`
- Customised Landing page: `docs/evidence/customised_landing_page.png`