# Task 1 : Version control integration

# Goal for Task 1:
Creating and pushing a Git repository containing a simple web application with a relational database.

#  What I built (My approach)
- I built a simple Node.js and Express Clinic Queue Board API and utilised a Postgresql database for anonymous queue tickets.
- I also did setup routes for health checks,listing tickets, creation of tickets and ticket status progress

# How I approached the task
I first started by setting up my folder structure on my laptop name it 'queueboard'. This was after deciding on what I was going to build and my choice of the tech stack. Then I set up the Git repo and remote added it to my local folder where i had first initialised git. Then I set up my folder structure by creating the necessary folders and files. I then installed the depences I needed and then created the database. After that, I went ahead to develop the APIs then tested the routes using curl commands and frequently pushed my changes to Github.

## The repo link
https://github.com/nyakiochristine/clinic-queueboard
- For the commits, I made sure I was descriptive and pushed my changes incrementally

## Security design choices and implementation
- I excluded .env file by adding it to .gitignore
- I used just fictional data for this test
- I ensured no data(patient related) was saved

## Challenges I faced here
- At first, when i was testing ticket creation,PostgreSQl rejected because 'ticket_number' was required but intiially in my API I had provided one. The decision I made then was to allow the database itself to generate the ticket numbers instead of trusting the clients to create their ticket numbers. I utlised the 'ALTER TABLE' command to apply the change to the database I had already created. Then tested the endpoint again.When I first tested ticket creation, PostgreSQL rejected the request because `ticket_number`was required but my API did not provide one. I decided the database should generate ticket numbers instead of trusting clients to create them. I added a PostgreSQL sequence and used itas the default value for `ticket_number`, producing identifiers such as `Q-0001`. Because thetable already existed locally, I also used `ALTER TABLE` to apply the default before retestingthe endpoint successfully.

## AI usage declaration
- I used AI(Codex specifically) for the API route boiler plate aand main Readme outline . I also used it to debug the database errors I was getting during testing. I took time to review what it generated and refactored where I saw the need to readjust before committing my changes to Github.

## Evidence -screenshots
- Database Creation & Updates : `docs/evidence/updates.png`
- Ticket creation test :  `docs/evi`docs/evidence/ticket_creation.png`dence/ticket_creation.png`
- Queue ticket Completed : `docs/evidence/queue_ticket_completed.png`



## Time spent

- I spent 1.5 hrs to fully test this





