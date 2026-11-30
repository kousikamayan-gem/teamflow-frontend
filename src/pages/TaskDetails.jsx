import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom'
import { BASE_URL } from '../utils/constants';
import { deleteTask, setTasks } from '../utils/taskSlice';

const TaskDetails = () => {

    const param = useParams();
    const navigate = useNavigate();
    const [task, setTask] = useState(null);
    const [dueDate, setDuedate] = useState(null);
    const user = useSelector((store) => store.user);
    if (!user) {
        navigate('/login-signup');
    }
    console.log("task param", param)
    const taskId = param.taskId;
    useEffect(()=> {
        fetchTask()
    },[taskId]);
    const fetchTask = async() =>{
        try {
            const response = await fetch(BASE_URL+`/api/project/task/${taskId}`, {
            method : 'GET',
            headers: {
                    'Content-Type': 'application/json',
                    'Authorization' : `Bearer ${localStorage.getItem('token')}`
                }
        });
        const newTask = await response.json();
        setTask(newTask);
        if(newTask && newTask.dueDate) {
            setDuedate(newTask.dueDate)
        } else {
            setDuedate(newTask.createdAt)
        }
        // console.log(newTask);
        } catch(error){
            console.error(error);
        }
        
    }
    if(!user) {
        navigate('/login-signup')
    }
    if(!task) {
        return <>No Tasks Found</>
    }
    const project = task?.projectId;
   
    const handleProjectClick = () => {
        navigate(`/projects/${task?.projectId}`);
    }
    const handleTaskDelete = async () => {
        try {
            const response = await fetch(BASE_URL + `/api/project/task/${taskId}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            })
            const data = await response.json();
            if (!response.ok) {
                throw new Error("Unable to delete project");
            }
            if (data.deleted) {
                deleteTask({ taskId })
                navigate('/dashboard')
            } else {
                throw new Error("Unable to delete project")
            }
        } catch (error) {
            console.error(error);
        }

    }
  return (
        <div className="card bg-base-100 border border-base-300 shadow-sm hover:shadow-lg transition-all duration-200 relative overflow-hidden">
            {/* Blue accent */}
            <div className="h-1 bg-primary w-full"></div>
            <div className="card-body gap-4">
                {/* Header */}
                <div className="flex justify-between items-start gap-3">
                    <div className="flex-1 min-w-0">
                        <span className="text-xs font-semibold text-primary uppercase tracking-wide">
                            Task #{task.id}
                        </span>

                        <h2 className="text-xl font-semibold mt-1">
                            {task.title}
                        </h2>

                        <p className="text-sm text-base-content/60 mt-1">
                            Assigned to: {task?.assignedToUserName || 'Unknown User'}
                        </p>
                    </div>

                    <button
                        onClick={handleProjectClick}
                        className="badge badge-primary badge-outline cursor-pointer p-3"
                    >
                        {project?.projectName || 'Project'} ↗
                    </button>
                    <button onClick={handleTaskDelete} disabled={task.assignedToUserId !== user.id} className="badge badge-error badge-outline cursor-pointer p-3">Delete Task</button>
                </div>
                  <div className="divider my-0"></div>
                  <div className="divider my-0"></div>

        {/* Description */}
        <div>
            <h3 className="font-semibold text-sm mb-2">
                Description
            </h3>

            <p className="text-sm text-base-content/70 leading-relaxed">
                {task.description || 'No description available'}
            </p>
        </div>
        {/* Task details */}
        <div className="grid grid-cols-3 gap-3 bg-base-200/50 rounded-lg p-3">
        <div>
                <p className="text-xs text-base-content/60 mb-2">
                    Priority
                </p>

                <span className={`badge ${
                    task.priority === 0
                        ? 'badge-success'
                        : task.priority === 1
                        ? 'badge-warning'
                        : 'badge-error'
                }`}>
                    {['Low', 'Medium', 'High'][task.priority]}
                </span>
            </div>
            <div>
                <p className="text-xs text-base-content/60 mb-2">
                    Status
                </p>

                <span className="badge badge-info">
                    {['Open', 'In Progress', 'Review', 'Done'][task.status]}
                </span>
            </div>

            <div className='form-control'>
                <label className='label'>
                    <span className='label-text font-semibold'>Due Date</span>
                </label>
                <input className='input input-bordered w-full' type='date' value={(task.dueDate ?? task.createdAt)?.slice(0,10)} onChange={()=> setDuedate((e) => e.target?.value)}/>
                
            </div>
        </div>
         {/* Comments section */}
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <h3 className="font-semibold text-sm">
                    Comments
                </h3>

                <span className="text-xs text-base-content/50">
                    {/* Replace with actual comments count */}
                    0 comments
                </span>
            </div>

            {/* Existing comments will go here */}
            <div className="bg-base-200/50 rounded-lg p-3">
                <p className="text-sm text-base-content/50">
                    No comments yet. Start a conversation!
                </p>
            </div>
             {/* Add comment */}
            <div className="flex gap-2 items-end">

                <textarea
                    className="textarea textarea-bordered w-full resize-none"
                    rows="2"
                    placeholder="Write a comment..."
                />

                <button
                    className="btn btn-primary btn-sm"
                    type="button">
                    Send
                </button>

            </div>
        </div>
            </div>
        </div>
    )
}

export default TaskDetails