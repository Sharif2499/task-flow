from fastapi import APIRouter, Depends, HTTPException, status
from ..schemas import TaskCreate
from ..database import get_db
from ..models import Task


router = APIRouter(prefix="/tasks", tags= ["Task"])

@router.post("/create-task", status_code=status.HTTP_201_CREATED)
def create_task(task : TaskCreate, db = Depends(get_db)):
  existing_task = db.query(Task).filter(Task.title == task.title).first()
  if existing_task:
    raise HTTPException(status_code=409, detail="Task with same title already exists")
  new_task = Task(**task.model_dump()) 
  db.add(new_task)
  db.commit()
  db.refresh(new_task)
  return new_task

@router.get("/get-tasks")
def get_tasks(db = Depends(get_db)):
  try:
    tasks = db.query(Task).all()
    return tasks
  except Exception as e:
    print(f" Error {e}")

@router.get("/get-task/{id}")
def get_task_by_id(id:int , db = Depends(get_db)):
  task = db.query(Task).filter(Task.id == id).first()
  if not task:
    raise HTTPException(status_code = 404,detail="Task not found")
  return task 

@router.put("/update-task")
def update_task(id:int,task:TaskCreate,db = Depends(get_db)):
  task_exist = db.query(Task).filter(Task.id == id).first()
  if not task_exist:
    raise HTTPException(status_code=404,detail="Task not found")
  for key , value in task.model_dump().items():
    setattr(task_exist,key,value)
  db.commit()
  db.refresh(task_exist)
  return task_exist 

@router.delete("/delete-task")
def delete_task(id:int,db = Depends(get_db)):
  task_exist = db.query(Task).filter(Task.id == id).first()
  if not task_exist:
    raise HTTPException(status_code=404,detail="Task not found")
  db.delete(task_exist)
  db.commit()
  return {"message":"Task is deleted"}

