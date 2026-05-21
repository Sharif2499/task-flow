import React, { useEffect, useState } from 'react'
import {
    Check,
    Pencil,
    Trash,
    Save
} from 'lucide-react'

import { ENDPOINTS, instance } from './api'
import { toast } from 'react-toastify'

const Task = () => {

    const [tasks, setTasks] = useState([])
    const [editable, setEditable] = useState(null)

    const [inputTask, setInputTask] = useState("")
    const [inputDescription, setInputDescription] = useState("")

    const getAllTasks = async () => {

        try {

            const res = await instance.get(
                ENDPOINTS.GET_TASK()
            )

            setTasks(res.data)

        } catch (error) {

            console.log(error)

            toast.error("Failed to fetch tasks")
        }
    }

    const addTask = async () => {

        if (!inputTask.trim()) {

            toast.error("Task title cannot be empty")

            return
        }

        try {

            await instance.post(
                ENDPOINTS.CREATE_TASK(),
                {
                    title: inputTask,
                    description: inputDescription,
                    completion: "pending"
                }
            )

            toast.success("Task created successfully")

            setInputTask("")
            setInputDescription("")

            getAllTasks()

        } catch (error) {

            console.log(error)

            toast.error("Failed to create task")
        }
    }

    const completeTask = async (id) => {

        const task = tasks.find(
            task => task.id === id
        )

        if (!task) return

        try {

            const updatedTask = {
            ...task,
            completion:
                task.completion === "completed"
                    ? "pending"
                    : "completed"
        }

            await instance.put(
                ENDPOINTS.UPDATE_TASK(id),
                updatedTask
            )

            toast.success("Task updated")

            getAllTasks()

        } catch (error) {

            console.log(error)

            toast.error("Failed to update task")
        }
    }

    const editTask = (e, id, field) => {

        setTasks(items =>
            items.map(item =>
                item.id === id
                    ? {
                        ...item,
                        [field]: e.target.value
                    }
                    : item
            )
        )
    }

    const saveTask = async (id) => {

        const task = tasks.find(
            task => task.id === id
        )

        if (!task) return

        if (!task.title.trim()) {

            toast.error("Title cannot be empty")

            return
        }

        try {

            await instance.put(
                ENDPOINTS.UPDATE_TASK(id),
                task
            )

            toast.success("Task updated")

            setEditable(null)

            getAllTasks()

        } catch (error) {

            console.log(error)

            toast.error("Failed to save task")
        }
    }

    const deleteTask = async (id) => {

        const confirmDelete = window.confirm(
            "Delete this task?"
        )

        if (!confirmDelete) return

        try {

            await instance.delete(
                ENDPOINTS.DELETE_TASK(id)
            )

            toast.success("Task deleted")

            getAllTasks()

        } catch (error) {

            console.log(error)

            toast.error("Failed to delete task")
        }
    }

    useEffect(() => {

        getAllTasks()

    }, [])

    return (

        <div className='container'>

            <div className='input-box'>

                <input
                    type="text"
                    placeholder='Task title'
                    value={inputTask}
                    onChange={(e) =>
                        setInputTask(e.target.value)
                    }
                />

                <textarea
                    placeholder='Task description'
                    value={inputDescription}
                    onChange={(e) =>
                        setInputDescription(e.target.value)
                    }
                />

                <button
                    className='add'
                    onClick={addTask}
                >
                    Add Task
                </button>

            </div>

           <div className='task-container'>

                {
                    tasks.length === 0 ? (

                        <p>No tasks available</p>

                    ) : (

                        tasks.map((item) => {

                            return (

                                <div
                                    key={item.id}
                                    className='task-items'
                                    style={{
                                        backgroundColor:
                                            item.completion === "completed"
                                                ? '#90EE90'
                                                : 'white'
                                    }}
                                >

                                    <div className='task-title'>
                                        <div className='task-content'> 
                                           <label>
                                                Title(within 255 characters):
                                            </label>
                                            <input
                                                type='text'
                                                value={item.title}
                                                disabled={
                                                    editable !== item.id
                                                }
                                                onChange={(e) =>
                                                    editTask(
                                                        e,
                                                        item.id,
                                                        "title"
                                                    )
                                                }
                                            />

                                            <label>
                                                Description:
                                            </label>
                                            <textarea
                                                value={
                                                    item.description || ""
                                                }
                                                disabled={
                                                    editable !== item.id
                                                }
                                                onChange={(e) =>
                                                    editTask(
                                                        e,
                                                        item.id,
                                                        "description"
                                                    )
                                                }
                                            />
                                            
                                            <p>Status: {item.completion}</p>

                                            <p>
                                                Created at:{" "}
                                                {
                                                    new Date(item.created_at)
                                                        .toLocaleString()
                                                }
                                            </p>

                                            <p>
                                                Updated at:{" "}
                                                {
                                                    new Date(item.updated_at)
                                                        .toLocaleString()
                                                }
                                            </p>
 
                                        </div>

                                        <Check
                                            size={80}
                                            style={{
                                                cursor: 'pointer'
                                            }}
                                            onClick={() =>
                                                completeTask(item.id)
                                            }
                                        />

                                    </div>

                                    <div className='icon-group'>

                                        {
                                            editable !== item.id ? (

                                                <Pencil
                                                    size={20}
                                                    style={{
                                                        cursor: 'pointer'
                                                    }}
                                                    onClick={() =>
                                                        setEditable(item.id)
                                                    }
                                                />

                                            ) : (

                                                <Save
                                                    size={20}
                                                    style={{
                                                        cursor: 'pointer'
                                                    }}
                                                    onClick={() =>
                                                        saveTask(item.id)
                                                    }
                                                />

                                            )
                                        }

                                        <Trash
                                            size={20}
                                            style={{
                                                cursor: 'pointer'
                                            }}
                                            onClick={() =>
                                                deleteTask(item.id)
                                            }
                                        />

                                    </div>

                                </div>

                            )
                        })
                    )
                }

            </div>

        </div>
    )
}

export default Task