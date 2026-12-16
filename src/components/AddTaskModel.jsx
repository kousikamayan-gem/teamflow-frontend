import React, { useEffect, useState } from 'react'
import { BASE_URL } from '../utils/constants';
import { useDispatch, useSelector } from 'react-redux';
import { addTasks } from '../utils/taskSlice';
import { addTaskToProject } from '../utils/projectSlice';

const AddTaskModel = ({onClose}) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('0');
    const [projectId, setProjectId] = useState('');
    const [assignedToUserId, setAssignedToUserId] = useState('');
    const dispatch = useDispatch();
    const user = useSelector((store)=> store.user);
    const myprojects = useSelector((store)=> store.myprojects);
    const [projects, setProjects] = useState([]);
    const [users, setUsers] = useState([]);
    useEffect(() => {
        fetchDropDownData();
    },[]);
    const fetchDropDownData = async () => {
        try {
            const headers = { 'Authorization': `Bearer ${localStorage.getItem('token')}` };
            const [projectResponse, userResponse] = await Promise.all([
                fetch(BASE_URL + '/api/project/projectsname', {headers}),
                fetch(BASE_URL + '/api/user/usersname',{headers})
            ]);
            if (!projectResponse.ok || !userResponse.ok) {
                throw new Error('Error in loading dropdown datas');
            }
            const projectData = await projectResponse.json();
            const userData = await userResponse.json();
            // console.log("project data", projectData);
            // console.log("user Data", userData)
            setProjects(projectData);
            setUsers(userData);
        } catch (error) {
            console.error(error)
        }
        
    }

    const handleCreateTask = async() => {
        if (!title.trim() || !projectId || !assignedToUserId) {
            alert('Please fill in all required fields');
            return;
        }
        try {
            const response = await fetch(BASE_URL+'/api/project/createTask', {
                method : 'POST',
                headers : {
                    'Content-Type' :'application/json',
                    'Authorization' : `Bearer ${localStorage.getItem('token')}`
                },
                body : JSON.stringify({
                    title,
                    description,
                    priority: Number(priority),
                    projectId: Number(projectId),
                    assignedToUserId: Number(assignedToUserId)
                })
            });
            const data = await response.json();
            
            if (!response.ok) {
                throw new Error(data.message || 'Task creation failed');
            }
            if(assignedToUserId === user.id) {
                dispatch(addTasks(data));
            }
            dispatch(addTaskToProject({projectId: data.projectId, task: data}))
            
            onClose();

        } catch (error) {
            console.error(error);
        }
    }
    // if(!projects.length || !users.length) {
    //     return <div className='flex justify-around'><span className="loading loading-dots loading-xl"></span></div>
    // }
    return (
    <div className="modal modal-open">
            <div className="modal-box">
                <h3 className="font-bold text-xl mb-4">Create Task</h3>

                <div className="form-control mb-3">
                    <label className="label">Task Title *</label>
                    <input
                        type="text"
                        className="input input-bordered w-full"
                        placeholder="Enter task title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </div>
                <div className="form-control mb-3">
                    <label className="label">Description</label>
                    <textarea
                        className="textarea textarea-bordered w-full"
                        placeholder="Enter task description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>
                <div className="form-control mb-3">
                    <label className="label">Priority</label>
                    <select
                        className="select select-bordered w-full"
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                    >
                        <option value="0">Low</option>
                        <option value="1">Medium</option>
                        <option value="2">High</option>
                    </select>
                </div>
                  <div className="form-control mb-3">
                    <label className="label">Project *</label>
                    <select
                        className="select select-bordered w-full"
                        value={projectId}
                        onChange={(e) => setProjectId(e.target.value)}
                    >
                        <option value="">Select project</option>
                        {projects.map(project => (
                            <option key={project.id} value={project.id}>
                                {project.projectName}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="form-control mb-4">
                    <label className="label">Assign To *</label>
                    <select
                        className="select select-bordered w-full"
                        value={assignedToUserId}
                        onChange={(e) => setAssignedToUserId(e.target.value)}
                    >
                        <option value="">Select user</option>
                        {users?.map(user => (
                            <option key={user.id} value={user.id}>
                                {user.userName}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="modal-action">
                    <button className="btn" onClick={onClose}>
                        Cancel
                    </button>
                    <button className="btn btn-success" onClick={handleCreateTask}>
                        Create Task
                    </button>
                </div>
            </div>
        </div>
  )
}

export default AddTaskModel