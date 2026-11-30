import React from 'react'
import { useSelector } from 'react-redux';
import ListCard from './ListCard';
const ProjectList = () => {
    const projects = useSelector((store) => store.myprojects);
    if(projects.length === 0) return <div>No projects available</div>;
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