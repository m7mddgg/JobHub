# JobHub

**A full-stack recruitment portal for browsing jobs, submitting applications and reviewing candidates.**

![Angular](https://img.shields.io/badge/Angular-14-DD0031?style=flat-square&logo=angular)
![Java](https://img.shields.io/badge/Java-17-183153?style=flat-square)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-4.2-458218?style=flat-square&logo=springboot&logoColor=white)
![SQL Server](https://img.shields.io/badge/SQL_Server-JPA-2455C3?style=flat-square)

[Architecture](#architecture) · [Run locally](#run-locally) · [API](#api) · [Demo limitations](#demo-limitations)

![Job board showing three sample openings](docs/images/jobs.png)

| Candidates | Administrators |
| --- | --- |
| Register a profile, add skills and save a CV locally | Create, edit and remove job postings |
| Browse roles by company, location, pay and skills | Review applications for a specific job |
| Apply and track application status | Accept or reject pending applications |

<details>
<summary><strong>View sign-in and registration screens</strong></summary>

![Sign in](docs/images/login.png)
![Create a profile](docs/images/register.png)

</details>

Screenshots show the Angular app running locally. The job board uses fictional listings from a mock API.

## Architecture

~~~mermaid
flowchart LR
  subgraph UI["Angular · 4200"]
    A[Pages and route guard] --> B[HTTP services]
    B --> C[Basic auth interceptor]
  end
  subgraph API["Spring Boot · 8080"]
    D[Spring Security] --> E[REST controllers]
    E --> F[Business services]
    F --> G[JPA repositories]
  end
  C -->|HTTP /api| D
  G --> H[(SQL Server)]
  A --> I[Browser localStorage for CVs]
  classDef client fill:#eaf1ff,stroke:#2863df,color:#142448
  classDef server fill:#e6f7ef,stroke:#128257,color:#113e32
  class A,B,C client
  class D,E,F,G server
~~~

[Frontend](frontend/src/app) contains the routed pages, guard, interceptor and HTTP services. [Backend](backend/src/main/java/com/jobs/jobhub) separates request handling, business logic and persistence. The profile page saves one PDF per user ID in browser `localStorage` (up to 2 MiB). The file stays in that browser profile and is never sent to the API. Clearing site data removes it.

~~~mermaid
erDiagram
    USER ||--o{ APPLICATION : submits
    JOB ||--o{ APPLICATION : receives
    APPLICATION {
        int userId
        int jobId
        enum status
    }
~~~

The diagram shows logical links by ID. Each application connects a profile to a job and records PENDING, ACCEPTED or REJECTED.

## Run locally

Use JDK 17, SQL Server and Node.js 16.20.x with npm for the Angular 14 toolchain. The Maven wrapper is included. Run both terminals from the repository root.

### 1. Start the API

Create an empty JobHub database. Give a local SQL login permission to create and update tables in it. Hibernate updates the schema at startup. In PowerShell, adjust the host and login as needed.

~~~powershell
cd backend
$env:SPRING_DATASOURCE_URL = 'jdbc:sqlserver://localhost:1433;databaseName=JobHub;encrypt=true;trustServerCertificate=true'
$env:SPRING_DATASOURCE_USERNAME = 'jobhub'
$env:SPRING_DATASOURCE_PASSWORD = Read-Host 'SQL login password' -MaskInput
$env:JOBHUB_USER_PASSWORD = Read-Host 'Choose a demo user password' -MaskInput
$env:JOBHUB_ADMIN_PASSWORD = Read-Host 'Choose a demo admin password' -MaskInput
.\mvnw.cmd spring-boot:run
~~~

Use PowerShell 7.1+ for -MaskInput. The certificate trust override is for local development only.

### 2. Start the web app

~~~powershell
cd frontend
npm ci
npm start
~~~

Open [localhost:4200](http://localhost:4200). Sign in as **admin** to create a job. Register a candidate profile in a fresh database, then sign in as **user** to try the application flow. Use the corresponding passwords chosen above.

## API

Base URL is http://localhost:8080/api. Registration is public. The client sends HTTP Basic credentials for protected requests.

| Resource | Routes |
| --- | --- |
| Profiles | POST /users · GET or PUT /users/{id} |
| Jobs | GET or POST /jobs · PUT, PATCH or DELETE /jobs/{id} |
| Applications | POST /applications · PATCH /applications/{id} |
| Candidate history | GET /applications/user/{userId} · GET /applications/user/{userId}/page |
| Job applicants | GET /applications/job/{jobId} |

## Demo limitations

Spring Security uses two in-memory accounts. Registering a profile does not create a login. The job page submits applications for user ID 1. Refreshing the browser clears the in-memory login. Before using real candidate data, connect authentication to persisted profiles, derive ownership from the authenticated principal, enforce access checks for records, protect local CV data, and use HTTPS.
