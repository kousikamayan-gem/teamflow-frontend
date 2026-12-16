import React, { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom'
import { BASE_URL } from '../utils/constants';
import { deleteTask, setTasks } from '../utils/taskSlice';
import Notification from '../components/Notification';
import ShimmerUI from '../components/ShimmerUI';

const TaskDetails = () => {

    const param = useParams();
    const navigate = useNavigate();
    const [task, setTask] = useState(null);
    const [editingField, setEditingField] = useState(null);
    const [editForm, setEditForm] = useState(null);
    const [notification, setNotification] = useState(null);
    const user = useSelector((store) => store.user);
    const [users, setUsers] = useState([]);
    if (!user) {
        navigate('/login-signup');
    }
    // console.log("task param", param)
    const taskId = param.taskId;
    useEffect(() => {
        fetchDropDownData();
    }, [taskId]);
    useEffect(() => {
        // console.log("users updated:", users);
    }, [users]);
    const updateField = (field, value) => {
        // spread the previous state and update the specific field with the new value
        setEditForm((prev) => ({ ...prev, [field]: value }));
    }
    
    const fetchDropDownData = async () => {
        try {
            const headers = { 'Authorization': `Bearer ${localStorage.getItem('token')}` };
            const [taskResponse, userResponse] = await Promise.all([
                fetch(BASE_URL + `/api/project/task/${taskId}`, { headers }),
                fetch(BASE_URL + '/api/user/usersname', { headers })
            ]);
            if (!taskResponse.ok || !userResponse.ok) {
                throw new Error('Error in loading dropdown datas');
            }
            const newTask = await taskResponse.json();
            const userData = await userResponse.json();
            // console.log("userdata", userData);
            setTask(newTask);
            setUsers(userData);
            setEditForm({
                title: newTask.title ?? '',
                description: newTask.description ?? '',
                priority: newTask.priority ?? '',
                status: newTask.status ?? '',
                dueDate: newTask.dueDate?.slice(0, 10) ?? newTask.createdAt?.slice(0, 10) ?? '',
                assignedToUserId: newTask.assignedToUserId ?? '',
                assignedToUserName: newTask.assignedToUserName ?? ''
            });
            // setEditingField(null);
            // console.log("users", users);
        } catch (error) {
            console.error(error)
        }
    }
    const hasChanges = editForm !== null && (editForm.title !== (task?.title ?? '')||
        editForm.description !== (task?.description ?? '') ||
        editForm.priority !== (task?.priority ?? '') ||
        editForm.status !== (task?.status ?? '') ||
        editForm.dueDate !== (task?.dueDate?.slice(0, 10) ?? task?.createdAt?.slice(0, 10) ?? '') ||
        editForm.assignedToUserId !== (task?.assignedToUserId ?? ''));
    if (!user) {
        navigate('/login-signup');
        return null;
    }
    if (!task) {
        return <ShimmerUI />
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
    const handleSave = async () => {
        try {
            const response = await fetch(
                BASE_URL + `/api/project/task/${taskId}`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${localStorage.getItem('token')}`
                    },
                    body: JSON.stringify({ title: editForm.title, description: editForm.description, priority: editForm.priority, status: editForm.status, dueDate: editForm.dueDate, assignedToUserId: editForm.assignedToUserId })
                }
            );

            if (!response.ok) {
                throw new Error(await response.text());
            }

            // If the API returns the updated task, use that response.
            const updatedTask = await response.json();
            if (!updatedTask.isUpdated) {
                setNotification({ type: 'error', message: 'Task update failed!' }); 
            } 
            setTask((prev) => ({ ...prev, title: editForm.title, description: editForm.description, priority: editForm.priority, status: editForm.status, dueDate: editForm.dueDate, assignedToUserId: editForm.assignedToUserId, assignedToUserName: editForm.assignedToUserName }));
            setEditingField(null);
            setNotification({ type: 'success', message: 'Task updated successfully!' });
        } catch (error) {
            console.error('Unable to save task:', error);
            setNotification({ type: 'error', message: 'Task update failed!' });
        }
    };
    return (
        <div className="card bg-base-100 border border-base-300 shadow-sm hover:shadow-lg transition-shadow duration-200 relative overflow-hidden">
            {/* Blue accent */}
            <div className="h-1 bg-primary w-full"></div>
            <div className="card-body gap-4">
                {/* Header */}
                <div className="flex justify-between items-start gap-3">
                    <div className="flex-1 min-w-0">
                        <span className="text-xs font-semibold text-primary uppercase tracking-wide">
                            Task #{task.id}
                        </span>

                        {/* Title */}
                        <div className="min-h-[40px] flex items-center">
                            {editingField === 'title' ? (
                                <input
                                    autoFocus
                                    className="input input-bordered input-sm w-full text-xl font-semibold focus:border-none focus:border-transparent"
                                    value={editForm?.title ?? ''}
                                    onChange={e => updateField('title', e.target.value)}
                                />
                            ) : (
                                <h2
                                    className="text-xl font-semibold w-full cursor-pointer"
                                    onClick={() => setEditingField('title')}
                                >
                                    {editForm?.title || task.title}
                                </h2>
                            )}
                        </div>

                        {/* Assigned user */}
                        <div className="min-h-[36px] flex items-center">
                            {editingField === 'assignedToUserId' ? (
                                <select
                                    autoFocus
                                    className="select select-bordered select-sm focus:border-none focus:border-transparent"
                                    value={editForm?.assignedToUserId ?? ''}
                                    onChange={e => {
                                        const selectedUser = users.find(
                                            u => u.id === Number(e.target.value)
                                        );

                                        if (selectedUser) {
                                            setEditForm(prev => ({
                                                ...prev,
                                                assignedToUserId: selectedUser.id,
                                                assignedToUserName: selectedUser.userName
                                            }));
                                        }
                                    }}
                                >
                                    {users.map(u => (
                                        <option value={u.id} key={u.id}>
                                            {u.userName}
                                        </option>
                                    ))}
                                </select>
                            ) : (
                                <p
                                    className="text-sm text-base-content/60 cursor-pointer"
                                    onClick={() => setEditingField('assignedToUserId')}
                                >
                                    Assigned to: {editForm?.assignedToUserName || 'Unknown User'}
                                </p>
                            )}
                        </div>
                    </div>
                    <button
                        className="btn btn-sm btn-success btn-outline min-h-0 h-auto px-3 py-1"
                        onClick={handleSave}
                        disabled={!hasChanges}
                    >
                        Save
                    </button>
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
                <div className="min-h-[120px]">
                    <h3 className="font-semibold text-sm mb-2">
                        Description
                    </h3>

                    {editingField === 'description' ? (
                        <textarea
                            autoFocus
                            className="textarea textarea-bordered w-full min-h-[90px]"
                            rows={4}
                            value={editForm?.description ?? ''}
                            onChange={e => updateField('description', e.target.value)}
                        />
                    ) : (
                        <p
                            className="text-sm text-base-content/70 leading-relaxed cursor-pointer"
                            onClick={() => setEditingField('description')}
                        >
                            {editForm?.description || task.description || 'No description available'}
                        </p>
                    )}
                </div>
                {/* Task details */}
                <div className="grid grid-cols-3 gap-3 bg-base-200/50 rounded-lg p-3">
                    <div>
                        <p className="text-xs text-base-content/60 mb-2">
                            Priority
                        </p>
                        {editingField === 'priority' ? (
                            <select
                                className="select select-bordered w-full"
                                value={editForm?.priority ?? task.priority}
                                onChange={e => updateField('priority', parseInt(e.target.value))}
                            >
                                <option value={0}>Low</option>
                                <option value={1}>Medium</option>
                                <option value={2}>High</option>
                            </select>
                        ) : (
                            <span className={`badge ${task.priority === 0
                                ? 'badge-success'
                                : task.priority === 1
                                    ? 'badge-warning'
                                    : 'badge-error'
                                }`} onClick={() => setEditingField('priority')}>
                                {['Low', 'Medium', 'High'][editForm?.priority ?? task.priority]}
                            </span>
                        )
                        }
                    </div>
                    <div>
                        <p className="text-xs text-base-content/60 mb-2">
                            Status
                        </p>
                        {
                            editingField === 'status' ? (
                                <select className="select select-bordered w-full"
                                    value={editForm?.status ?? task.status}
                                    onChange={(e) => updateField('status', parseInt(e.target.value))}>
                                    <option value={0}>Open</option>
                                    <option value={1}>In Progress</option>
                                    <option value={2}>Review</option>
                                    <option value={3}>Done</option>
                                </select>
                            ) : (
                                <span className="badge badge-info" onClick={() => setEditingField('status')}>
                                    {['Open', 'In Progress', 'Review', 'Done'][editForm?.status ?? task.status]}
                                </span>)
                        }
                    </div>

                    <div className='form-control'>
                        <label className='label'>
                            <span className='label-text font-semibold'>Due Date</span>
                        </label>
                        <input className='input input-bordered w-full' type='date' value={(editForm?.dueDate ?? '')?.slice(0, 10)} onChange={(e) => { updateField('dueDate', e.target?.value) }} />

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

                {notification && (
                    <Notification type={notification.type} message={notification.message} onClose={() => setNotification(null)} />
                )}


            </div>
        </div>
    )
}

export default TaskDetails