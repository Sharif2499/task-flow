import axios from 'axios'
import { toast } from 'react-toastify'

export const ENDPOINTS={
    CREATE_TASK : ()=>"/tasks/create-task",
    GET_TASK :()=>"/tasks/get-tasks",
    UPDATE_TASK :(id)=>`/tasks/update-task?id=${id}`,
    DELETE_TASK: (id)=>`/tasks/delete-task?id=${id}`
}

export const instance = axios.create({
    baseURL:"http://127.0.0.1:8000/"
})
