## Project link
https://assignment02-neon.vercel.app/api/issues

## Features
JWT Authentication/
Role-Based Authorization/
PostgreSQL Database
Express.js REST API
Global Error Handling
Modular Architecture
Vercel Deployment
Filtering & Sorting Support
Input Validation
TypeScript Support


### Tech Stack
#Backend<br>
Node.js<br>
Express.js<br>
TypeScript<br>
#Database<br>
PostgreSQL<br>
pg (node-postgres)<br>
#Authentication<br>
JWT (JSON Web Token)<br>
bcrypt<br>
#Deployment<br>
Vercel<br>

##Project Structure<br>
src/<br>
│<br>
├── config/<br>
├── db/<br>
├── middlewares/<br>
├── modules/<br>
│   ├── auth/<br>
│   └── issues/<br>
│<br>
├── app.ts<br>
├── server.ts<br>



## API  Endpoint

1 auth api<br>
**post** http://localhost:4000/api/auth/signup,<br>
**post** http://localhost:4000/api/auth/login<br>
2 Issues api<br>
**post** http://localhost:4000/api/issues<br>
**get** http://localhost:4000/api/issues<br>
**put** http://localhost:4000/api/issues/1<br>
**delete** http://localhost:4000/api/issues/2<br>
**get** http://localhost:4000/api/issues/2<br>
