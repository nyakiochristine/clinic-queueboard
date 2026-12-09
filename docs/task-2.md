# Task 2: Containerization with Docker
- Containerize the Clinic Queue Board application so it can run consistently with all required dependencies.

# My implementation(Containerization)
- I containerized both Node.js and Express API service as well a the database service.Then intiialized database schema through file init.sql

## Docker files setup
- I set up 3 Docker files. One, Dockerfile:this built the API image docker-compose.yml: runs the api and the database server  and .dockerignore: here declared all the sensitive local files from the image

# How to run docker
docker compose up --build

## Container design
The API listens on port  `3000`. then the Docker compose maps host port to the API container. All PostgreSQL data is retainer within the docker volume

## Security design decisions
- One, I setup a dockerignore files to ensure sensitive files do nto enter the image such as .env file
- I made sure that PostgreSQL is only available to services available within only the internal network of Docker
 ## Challenges faced
 - At first, Daemon was not accepting commands since Docker was nto yet fully running.
 - I resolved this first by ensuring Docker  was running

 ## Evidence/Screenshots
 - Docker Running : `docs/evidence/docker_running.png`                                     
 - Docker Ticket creation test :  `docs/evidence/docker_ticket_creation.png`
 - Docker Compose Services Running : `docs/evidence/compose_services_running.png`  

 ## AI usage
 I used AI to generate Dockerfile boiler plate and also in troubleshoot one of the errors I got. 
 
 ## Time spent
 Around 30 minutes

                                                                                                 
                                                                                                 
                                                                                                 
                                                                                                 