import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { BASE_URL } from '../utils/constants'
import { setTasks } from '../utils/taskSlice'
import Navbar from '../components/Navbar'
import Body from '../components/Body'
import { setProjects } from '../utils/projectSlice'
import AddProjectModel from '../components/AddProjectModel'
import AddTaskModel from '../components/AddTaskModel'

const Dashboard = () => {
  const user = useSelector((store) => store.user);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const dispatch = useDispatch();
  const [showProjectModel, setShowProjectModel] = useState(false);
  const [showTaskModel, setShowTaskModel] = useState(false);
  // console.log(token);

  useEffect(()=> {
    if(!user) {
      navigate('/login-signup');
    } else {
      fetchUserData();
    }
  },[user]);
  const fetchUserData =  async() => {
    try {
      const response = await fetch(BASE_URL+'/api/project/mytasks',{
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      const data = await response.json();
      // console.log('User tasks:', data);
      dispatch(setTasks(data));

      const projectResponse = await fetch(BASE_URL +'/api/project/myprojects', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      const projectData = await projectResponse.json();
      dispatch(setProjects(projectData));
      // console.log('User projects:', projectData);
    } catch(error) {
      console.error('Error fetching user tasks:', error);
    }
  }
  
  return (
    <div>
      <Navbar />
      <div className='flex justify-between m-6'>
        <p className='text-2xl'>Dashboard</p>
        <div>
          <button className="btn btn-soft btn-success" onClick={() => setShowProjectModel(true)}> Add Project</button>
          <button className="btn btn-soft btn-success bg-emerald-900 text-white" onClick={() => setShowTaskModel(true)}>+ Add Task</button>
        </div>
      </div>
      <Body/>
      {
        showProjectModel && <AddProjectModel onClose={() => setShowProjectModel(false)} />
      }
      {
        showTaskModel && <AddTaskModel onClose={()=> setShowTaskModel(false)} />
      }
    </div>
  )
}

export default Dashboard;