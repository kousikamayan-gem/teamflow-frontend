import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { BASE_URL, STATUS_COLUMNS } from '../utils/constants';
import TaskCard from '../components/TaskCard';
import AddTaskModel from '../components/AddTaskModel';
import { deleteProject } from '../utils/projectSlice';
import Notification from '../components/Notification';
import ShimmerUI from '../components/ShimmerUI';

const ProjectDetails = () => {
    const projectId = useParams().projectId;
    const [project, setProject] = useState(null);
    const [showTaskModel, setShowTaskModel] = useState(false);
    const [editField, setEditField] = useState(null);
    const [editForm, setEditForm] = useState(null);
    const [notification, setNotification] = useState(null)
    const navigate = useNavigate();
    const user = useSelector((store) => store.user);
    if (!user) {
        navigate('/login-signup');
    }
    // const projects = useSelector((store) => store.myprojects);
    // const project = projects.find((p) => p.id == Number(projectId));
    useEffect(() => {
        fetchProject()
    }, [projectId, showTaskModel]);
    const fetchProject = async () => {
        const response = await fetch(BASE_URL + `/api/project/currentProject/${projectId}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });
        const data = await response.json();
        if (!response.ok) {
            throw new Error("Unable to get project");
        }
        setProject(data);
        setEditForm({
            projectName: data.projectName ?? '',
            description: data.description ?? ''
        })
    }
    if (!project) {
        return <ShimmerUI />
    }
    const updateEditField = (field, value) => {
        setEditForm(prev => ({ ...prev, [field]: value }));
    }
    const handleDeleteProject = async () => {
        const response = await fetch(BASE_URL + `/api/project/project/${projectId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        })
        const data = await response.json();
        if (!response.ok) {
            throw new Error("Unable to delete project");
        }
        if (data.deleted) {
            deleteProject({ projectId })
            navigate('/dashboard')
        } else {
            throw new Error("Unable to delete project")
        }

    }
    const hasChanges =  editForm != null && (editForm.projectName !== (project?.projectName ?? '') ||
            editForm.description !== (project?.description ?? ''));
    
    // Save project
    const handleSave = async () => {
        try {

            const response = await fetch(BASE_URL + `/api/project/project/${projectId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify({ projectName: editForm?.projectName, description: editForm?.description })
            })
            console.log({ projectName: editForm?.projectName, description: editForm?.description })
            if (!response.ok) {
                setNotification({ type: 'error', message: "Failed to Save" });
                return;
            }
            const updatedProject = await response.json();
            if (!updatedProject.isSuccess) {
                setNotification({ type: 'error', message: "Failed to Save" })
                return;
            }
            setProject((prev) => ({ ...prev, projectName: editForm.projectName, description: editForm.description}));
            setEditField(null);
            setNotification({ type: 'success', message: "Project Saved Succesfully!" })

        } catch (error) {
            setNotification({ type: 'error', message: "Failed to Save" })
            console.error(error)
        }
    }
    // Get All tasks from the projects
    const tasks = project.tasks;
    return (
        <>
            <div className="container mx-auto p-4 space-y-6">
                <div className="flex justify-between items-start gap-4">

                    {/* Project Details */}
                    <div className='container mx-auto p-4 space-y-6'>
                        <div className="min-h-[56px] w-full flex items-center">
                            {editField === 'projectName' ? (
                                <input
                                    autoFocus
                                    className="input input-bordered w-full text-3xl font-bold h-[52px] min-h-0 focus:border-none focus:border-transparent"
                                    onChange={(e) => updateEditField('projectName', e.target.value)}
                                    value={editForm?.projectName ?? ''}
                                />
                            ) : (
                                <h1
                                    className="text-3xl font-bold w-full cursor-pointer"
                                    onClick={() => setEditField('projectName')}
                                >
                                    {editForm?.projectName || 'Untitled Project'}
                                </h1>
                            )}
                        </div>

                        <div className="min-h-[90px] w-full">
                            {editField === 'description' ? (
                                <textarea
                                    autoFocus
                                    className="textarea textarea-bordered w-full min-h-[90px] resize-none focus:border-none focus:border-transparent"
                                    rows={1}
                                    onChange={(e) => updateEditField('description', e.target.value)}
                                    value={editForm?.description ?? ''}
                                />
                            ) : (
                                <p
                                    className="text-sm text-base-content/70 leading-relaxed cursor-pointer w-full whitespace-pre-wrap"
                                    onClick={() => setEditField('description')}
                                >
                                    {editForm?.description || 'No description available'}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3 shrink-0">
                        <button
                            className="btn btn-sm btn-success btn-outline min-h-0 h-auto px-3 py-1"
                            onClick={handleSave}
                            disabled={!hasChanges}
                        >
                            Save
                        </button>
                        <button
                            className="btn btn-primary"
                            disabled={project?.ownerId !== user?.id}
                            onClick={() => setShowTaskModel(true)}
                        >
                            Add Task
                        </button>

                        <button
                            className="btn btn-error"
                            disabled={project?.ownerId !== user?.id}
                            onClick={handleDeleteProject}
                        >
                            Delete Project
                        </button>

                    </div>
                </div>
                {/* Active task columns */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {
                        STATUS_COLUMNS.map(column => {
                            const columnTasks = tasks.filter(task => task.status == column.id);
                            return (
                                <div key={column.id} className="bg-base-200 rounded-xl p-4 space-y-4">
                                    <div className='flex justify-between items-center'>
                                        <h2 className='font-bold text-lg'>
                                            {column.title}
                                        </h2>
                                        <span className="badge badge-neutral">
                                            {columnTasks.length}
                                        </span>
                                    </div>
                                    {
                                        columnTasks.length === 0 ? <p className="text-sm text-base-content/50 text-center py-5">
                                            No tasks
                                        </p> : (
                                            columnTasks.map(task => <TaskCard key={task.id} task={task} />)
                                        )
                                    }
                                </div>
                            )
                        })
                    }
                </div>
                {/* Completed tasks */}
                <div className="bg-purple-100 border border-purple-200 rounded-xl p-5">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold text-purple-900">
                            Completed Tasks
                        </h2>

                        <span className="badge bg-purple-200 text-purple-900 border-0">
                            {tasks.filter(task => task.status === 3).length}
                        </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {tasks.filter(t => t.status === 3).map(task => (<div key={task.id} className="cursor-pointer bg-purple-200 border border-purple-300 rounded-lg p-4 " onClick={() => { navigate(`/tasks/${task?.id}`) }}>
                            <h3 className="font-semibold text-purple-950">
                                {task.title}
                            </h3>
                            <p className="text-sm text-purple-800 mt-2">
                                Assigned to: {task.assignedToUserName || 'Unknown User'}
                            </p>
                            <span className="badge bg-purple-300 text-purple-950 border-0 mt-3">
                                Done
                            </span>
                        </div>))}
                    </div>
                    {tasks.every(task => task.status !== 3) && (
                        <p className="text-sm text-purple-800">
                            No completed tasks yet.
                        </p>
                    )}
                </div>
            </div>
            {
                showTaskModel && <AddTaskModel onClose={() => setShowTaskModel(false)} />
            }
            {notification && (
                <Notification type={notification.type} message={notification.message} onClose={() => setNotification(null)} />
            )}
        </>
    )
}

export default ProjectDetails