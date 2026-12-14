import React, { useEffect } from 'react'
import { useSelector } from 'react-redux';
import ListCard from './ListCard';
import ShimmerUI from './ShimmerUI';
import { useNavigate } from 'react-router-dom';

const TaskList = () => {
    const tasks = useSelector((store) => store.mytasks);
    const user = useSelector((store) => store.user);
    const navigate = useNavigate();
    if(user == null) {
      navigate('/login-signup')
    }
    useEffect(() => {
      const timer = setTimeout(() => {
        <ShimmerUI/>
      }, 3000);
      return ()=> clearTimeout(timer);
    },[])
    if(tasks.length === 0) return <div className='my-10 text-2xl'>No tasks available!</div>;
    // console.log(tasks);
  return (
    <ul className=" list bg-base-100 rounded-box shadow-md">
        {
            tasks.map((task)=> { return <ListCard key={task.id} item={task} />})
        }
    </ul>
  )
}

export default TaskList