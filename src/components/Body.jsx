import React from 'react'
import { useState } from 'react'
import TaskList from './TaskList'
import ProjectList from './ProjectList'

const Body = () => {
     const [activeTab, setActiveTab] = useState('my-tasks');
  return (
    <div className='container mx-auto mt-4 flex flex-col items-center justify-center'>
        <div role="tablist" className="tabs tabs-border">
            <a role="tab" className={`tab text-2xl ${activeTab === 'my-tasks' ? 'tab-active' : ''}`}  onClick={() => setActiveTab('my-tasks')}>My Tasks</a>
            <a role="tab" className={`tab text-2xl ${activeTab === 'my-projects' ? 'tab-active' : ''}`}  onClick={() => setActiveTab('my-projects')}>My Projects</a>
      </div>
      {activeTab === 'my-tasks' ? <TaskList/> : <ProjectList/>}
    </div>
  )
}

export default Body