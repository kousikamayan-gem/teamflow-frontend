import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { BASE_URL, STATUS_COLUMNS } from '../utils/constants';
import TaskCard from '../components/TaskCard';
import AddTaskModel from '../components/AddTaskModel';
import { deleteProject } from '../utils/projectSlice';

const ProjectDetails = () => {
    const projectId = useParams().projectId;
    const [project, setProject] = useState(null);
    const [showTaskModel, setShowTaskModel] = useState(false);
    const navigate = useNavigate();
    const user = useSelector((store) => store.user);
    if(!user) {
        navigate('/login-signup');
    }
    // const projects = useSelector((store) => store.myprojects);
    // const project = projects.find((p) => p.id == Number(projectId));
    useEffect(() => {
        fetchProject()
    }, [projectId ,showTaskModel]);
    const fetchProject = async() => {
        const response = await fetch(BASE_URL+`/api/project/currentProject/${projectId}`, {
            method : 'GET',
            headers : {
                'Authorization' : `Bearer ${localStorage.getItem('token')}`
            }
        });
        const data = await response.json();
        if(!response.ok) {
            throw new Error("Unable to get project");
        }
        setProject(data);
    }
    if(!project) { 
        return <p>Project Not found!</p>
    }
    const handleDeleteProject = async() => {
        const response = await fetch(BASE_URL+`/api/project/project/${projectId}`, {
            method : 'DELETE',
            headers : {
                'Authorization' : `Bearer ${localStorage.getItem('token')}`
            }
        })
        const data = await response.json();
        if(!response.ok) {
            throw new Error("Unable to delete project");
        }
        if(data.deleted) {
            deleteProject({projectId})
            navigate('/dashboard')
        } else {
            throw new Error("Unable to delete project")
        }
        
    }
    // Get All tasks from the projects
    const tasks = project.tasks;
  return (
    <>
      <div className="container mx-auto p-4 space-y-6">
          <div className="flex justify-between items-start gap-4">

            {/* Project Details */}
            <div>
                <h1 className="text-3xl font-bold">
                    {project.projectName}
                </h1>

                <p className="text-base-content/70 mt-3">
                    {project.description || 'No description available'}
                </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 shrink-0">

                <button
                    className="btn btn-primary"
                    disabled={project.ownerId !== user.id}
                    onClick={() => setShowTaskModel(true)}
                >
                    Add Task
                </button>

                <button
                    className="btn btn-error"
                    disabled={project.ownerId !== user.id}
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
                                    columnTasks.map(task => <TaskCard key={task.id} task={task}/>)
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
                  {tasks.filter(t => t.status === 3).map(task => (<div key={task.id} className="bg-purple-200 border border-purple-300 rounded-lg p-4">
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
        showTaskModel && <AddTaskModel onClose={()=> setShowTaskModel(false)} />
      }
      </>
  )
}

export default ProjectDetails