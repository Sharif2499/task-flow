# TaskFlow
A simple full-stack personal task manager application
## Tech Stack
- Backend: FastAPI
- Database: postgreSQL
- Frontend: React + Vite
### Backend Setup (runs on: http://127.0.0.1:8000)
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```
### Frontend Setup (runs on: http://localhost:5173)
```bash
cd frontend
npm install
npm run dev
```
## Features
- View all tasks
- Add task
- Edit task
- Delete task
- Toggle completed/pending
- Validation handling
- Persistent postgreSQL storage
## Environment Variables
Create .env from .env.example
```bash
DATABASE_URL = postgresql://postgres:password@localhost:5432/database_name
```
## Future Improvements
- Authentication
- Filter tasks
- Automated tests
- Due dates
- Task priorities
