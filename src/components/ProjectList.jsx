import React, { useEffect } from 'react'
import { useSelector } from 'react-redux';
import ListCard from './ListCard';
import ShimmerUI from './ShimmerUI';
import { useNavigate } from 'react-router-dom';
const ProjectList = () => {
    const projects = useSelector((store) => store.myprojects);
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
    
    if(projects.length === 0) return <div className='my-10 text-2xl'>No projects available!</div>;
    // console.log(projects);
  return (
    <ul className="list bg-base-100 rounded-box shadow-md">
        {
            projects.map((project)=> { return <ListCard key={project.id} item={project} />})
        }
    </ul>
  )
  
}

export default ProjectList