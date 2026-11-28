Notes Task API

A RESTful Task Management API built using Node.js, Express.js, MongoDB, and Mongoose.

This project allows users to create, view, update, delete, filter, sort, and manage tasks through REST API endpoints.

Project Overview

The Notes Task API is a backend application designed to manage daily tasks efficiently using CRUD operations.

Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JavaScript
- Postman
- Git & GitHub

Project Structure

NotesTaskAPI/
│
├── config/
│   └── db.js
│
├── models/
│   └── Task.js
│
├── controllers/
│   └── taskController.js
│
├── routes/
│   └── taskRoutes.js
│
├── middleware/
│   └── errorMiddleware.js
│
├── .env
├── .gitignore
├── package.json
├── server.js
└── README.md

Installation and Setup

1. Clone Repository

git clone https://github.com/Aman697784/NotesTaskAPI.git

2. Open Project

cd NotesTaskAPI

3. Install Dependencies

npm install

4. Configure Environment Variables

Create a ".env" file:

PORT=5000
MONGO_URI=your_mongodb_connection_string

Never upload your ".env" file to GitHub.

5. Start Server

node server.js

Or, if your package.json has a development script:

npm run dev

API Endpoints

Base URL:

"http://localhost:5000"

Method| Endpoint| Description
POST| "/api/tasks"| Create a task
GET| "/api/tasks"| Get all tasks
GET| "/api/tasks/:id"| Get single task
PUT| "/api/tasks/:id"| Update a task
DELETE| "/api/tasks/:id"| Delete a task

Sample API Requests and Outputs

1. Create Task

POST "/api/tasks"

Request Body:

{
  "title": "Learn Node.js",
  "description": "Complete API project",
  "completed": false,
  "priority": "high"
}

Expected Response:

{
  "success": true,
  "data": {
    "_id": "674abc123",
    "title": "Learn Node.js",
    "description": "Complete API project",
    "completed": false,
    "priority": "high"
  }
}

2. Get All Tasks

GET "/api/tasks"

Example Response:

{
  "success": true,
  "count": 1,
  "data": [
    {
      "title": "Learn Node.js",
      "completed": false,
      "priority": "high"
    }
  ]
}

3. Update Task

PUT "/api/tasks/TASK_ID"

Example Request:

{
  "completed": true
}

4. Delete Task

DELETE "/api/tasks/TASK_ID"

Example Response:

{
  "success": true,
  "message": "Task deleted successfully"
}

Note: These are illustrative sample responses. Actual response formats depend on your controller implementation.

Browser Output

When the server starts successfully, open:

"http://localhost:5000"

Expected output:

Notes Task API is Running!

Screenshots

Add your actual Postman screenshots here after testing the APIs:

1. Server Running
2. Create Task
3. Get All Tasks
4. Update Task
5. Delete Task

Example:

![Server Running](screenshots/server.png)

![Create Task](screenshots/create-task.png)

![Get All Tasks](screenshots/get-tasks.png)

![Update Task](screenshots/update-task.png)

![Delete Task](screenshots/delete-task.png)

Create a folder named "screenshots" and put your actual screenshots inside it.

Author

AMAN RAJ

GitHub: https://github.com/Aman697784

License

This project is created for educational and internship purposes.
