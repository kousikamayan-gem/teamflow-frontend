import React from 'react'
import { useSelector } from 'react-redux';
import ListCard from './ListCard';

const TaskList = () => {
    const tasks = useSelector((store) => store.mytasks);
    if(tasks.length === 0) return <div>No tasks available</div>;
    // console.log(tasks);
  return (
    <ul className="  list bg-base-100 rounded-box shadow-md">
        {
            tasks.map((task)=> { return <ListCard key={task.id} item={task} />})
        }
    </ul>
  )
}

export default TaskList