import React, { useEffect, useState } from 'react'
import { BASE_URL } from '../utils/constants';
import { useDispatch, useSelector } from 'react-redux';
import { addProject } from '../utils/projectSlice';

const AddProjectModel = ({onClose}) => {
    const [projectName, setProjectName] = useState('');
    const [description, setDescription] = useState('');
    const [ownerId, setOwnerId] = useState('');
    const [loading, setLoading] = useState(false);
    const [users, setUsers] = useState([]);
    const dispatch = useDispatch();
    const user = useSelector((store) => store.user);

    useEffect(() => {
        fetchUsers()
    }, [])
    const fetchUsers = async() => {
        try {
            setLoading(true);
            const response = await fetch(BASE_URL+'/api/user/usersname', {
                method : 'GET',
                headers : {
                    'Authorization' : `Bearer ${localStorage.getItem('token')}`
                }
            });
            const result = await response.json();
            if(!response.ok) {
                throw new Error("Failed To fetch Users")
            }
            setUsers(result);
        } catch(error)
        {
            console.error(error);
        } finally {
            setLoading(false);
        }
        
    }
    const handleCreateProject = async() => {
        try {
            var newProject = await fetch(BASE_URL+'/api/project/createProject', {
                method : 'POST',
                headers : {
                    'Authorization' : `Bearer ${localStorage.getItem('token')}`,
                    'Content-Type' : 'application/json'
                },
                body : JSON.stringify({projectName, description,'OwnerId':Number(ownerId)})
            });
            
            if(!newProject.ok) {
                throw new Error("Project not created successfully");
            }
            onClose();
            var response = await newProject.json();
            // console.log(response);
            if(user.id === response.ownerId) {
                dispatch(addProject(response));
            }
        } catch(error) {
            console.error(error);
        }
    }
    return (
        <div className="modal modal-open">
            <div className="modal-box">
                <h3 className="font-bold text-xl mb-4">
                    Create Project
                </h3>
                {/* Project Name */}
                <div className="form-control mb-3">
                    <label className="label">
                        <span className="label-text">Project Name *</span>
                    </label>

                    <input
                        type="text"
                        placeholder="Enter project name"
                        className="input input-bordered w-full"
                        value={projectName}
                        onChange={(e) => setProjectName(e.target.value)}
                    />
                </div>
                 {/* Description */}
                <div className="form-control mb-3">
                    <label className="label">
                        <span className="label-text">Description</span>
                    </label>

                    <textarea
                        placeholder="Enter project description"
                        className="textarea textarea-bordered w-full"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>
                {/* Owner */}
                <div className="form-control mb-4">
                    <label className="label">
                        <span className="label-text">Project Owner *</span>
                    </label>

                    <select
                        className="select select-bordered w-full"
                        value={ownerId}
                        onChange={(e) => setOwnerId(e.target.value)}
                    >
                        <option value="">{ loading ? 'Fetching Users' : 'Select owner'}</option>
                        {
                            users?.map(u => (<option key={u.id} value={u.id}>
                                {u.userName}
                            </option>))
                        }
                    </select>
                </div>
                 {/* Buttons */}
                <div className="modal-action">
                    <button
                        className="btn"
                        onClick={onClose}
                    >
                        Cancel
                    </button>

                    <button className="btn btn-success" onClick={handleCreateProject}>
                        Create Project
                    </button>
                </div>
            </div>
            {/* <div
                className="modal-backdrop"
                onClick={onClose}
            /> */}
        </div>
    )
}

export default AddProjectModel