# task-flow
A full-stack personal task management web application built with modern web technologies, allows users to create, manage, update, complete, and delete tasks with persistent PostgreSQL database storage and a responsive frontend interface.

This project was developed as part of a full-stack development assignment focused on REST API architecture, CRUD operations, database integration, validation, and clean code organization.

## Features
- Core Features
- Create new tasks
- View all tasks
- Edit existing tasks
- Delete tasks
- Toggle task completion status
- Persistent PostgreSQL database storage
- Real-time frontend updates
- RESTful API architecture
- Input validation
- Prevent Duplicate task creation when already similar titled task exists
## Additional Enhancements
- Task descriptions
- Created and updated timestamps
- Status-based task highlighting
- Proper HTTP status codes
- Enum-based completion validation
- Error handling with meaningful responses
- Responsive UI
## Prerequisites 
- Node version 3.11.2
- Python version 24.15.0
## Tech Stack
- Backend: FastAPI, SQLAlchemy ORM, Pydantic
- Database: postgreSQL
- Frontend: React + Vite (React, Axios, React Toastify, Lucide React Icons , CSS)

## Database Schema
Table: tasks
| Column      | Type         | Description                         |
| ----------- | ------------ | ----------------------------------- |
| id          | INTEGER      | Primary Key                         |
| title       | VARCHAR(255) | Required task title                 |
| description | TEXT         | Optional task description           |
| completion  | VARCHAR(20)  | `pending` or `completed`            |
| created_at  | TIMESTAMP    | Auto-generated creation timestamp   |
| updated_at  | TIMESTAMP    | Auto-updated modification timestamp |

## API Endpoints
| Method | Endpoint                     | Description          |
| ------ | ---------------------------- | -------------------- |
| GET    | `/tasks/get-tasks`           | Get all tasks        |
| GET    | `/tasks/get-task/{id}`       | Get task by ID       |
| POST   | `/tasks/create-task`         | Create a new task    |
| PUT    | `/tasks/update-task?id={id}` | Update existing task |
| DELETE | `/tasks/delete-task?id={id}` | Delete task          |

## Validation & Error Handling
The application includes:
- Backend validation using Pydantic
- Enum-based task status validation
- Prevent Duplicate task creation
- Proper HTTP status codes
- Meaningful error responses
#### Example Valid Status Values
```bash
{
  "completion": "pending"
}
```
or:
```bash
{
  "completion": "completed"
}
```

## HTTP Status Codes Used
| Status Code | Meaning                       |
| ----------- | ----------------------------- |
| 200         | Successful request            |
| 201         | Task created successfully     |
| 404         | Task not found                |
| 409         | Duplicate task conflict       |
| 422         | Validation error              |

## Local Setup Instructions
1. Clone Repository
```bash
git clone https://github.com/Sharif2499/task-flow
cd task-flow
```
### Backend Setup
2. Create Virtual Environment
```bash
python -m venv venv
```
#### Activate Virtual Environment
- Windows
```bash
venv\Scripts\activate
```
- Linux / Mac
```bash
source venv/bin/activate
```
3. Install Dependencies
```bash
cd backend
pip install -r requirements.txt
```
4. Configure PostgreSQL

### Create a PostgreSQL database.

Example:
```bash
CREATE DATABASE taskflow;
```
5. Configure Environment Variables

#### Create .env file (file renaming from "backend/.env.example" to "backend/.env" and update or create a new one) as:
```bash
DATABASE_URL=postgresql://username:password@localhost/database_name
```
For example if username = "postgres", password ="ab345678", database_name =  "Taskflow" then save "backend/.env" file as :
```bash
DATABASE_URL = postgresql://postgres:ab345678@localhost:5432/Taskflow
```

6. Start Backend Server
```bash
uvicorn src.main:app --reload
```
Backend runs at:

http://127.0.0.1:8000

Swagger Docs:

http://127.0.0.1:8000/docs

Open Redoc:

http://127.0.0.1:8000/redoc
## Frontend Setup
8. Install Frontend Dependencies
```bash
cd frontend
npm create vite@latest
npm install axios react-toastify lucide-react react-router-dom
```
9. Start Frontend 
```bash
npm run dev
```
Frontend runs at:

http://localhost:5173

#### Example Task JSON
```bash
{
  "title": "Prepare assignment",
  "description": "Finish Task-Flow project",
  "completion": "pending"
}
```
## Design Decisions
- PostgreSQL was used instead of SQLite for better relational database familiarity and scalability.
- FastAPI was chosen for high-performance backend API development and automatic validation.
- SQLAlchemy ORM was used for database interaction and clean model management.
- Enum-based validation ensures task status consistency.
- Duplicate task titles are prevented at both API and business-logic levels.
## Future Improvements
- Authentication & authorization
- Multi-user support
- Task priorities
- Due dates
- Search & filtering
- Unit testing
- Docker deployment
- Cloud deployment
## AI Usage Disclosure
AI assistance tools were used selectively for:
- Debugging support
- Architecture guidance
- Validation improvement suggestions
- Documentation refinement

All implementation decisions, integration, testing, debugging, and project understanding were performed independently.


#### Author

Developed by Md. Sharifujjaman

GitHub: [https://github.com/Sharif2499] 

