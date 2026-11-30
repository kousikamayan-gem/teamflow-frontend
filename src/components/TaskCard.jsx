import React from 'react'
import { PRIORITY_NAMES, PRIORITY_STYLES } from '../utils/constants'
import { useNavigate } from 'react-router-dom'

const TaskCard = ({task}) => {
    const navigate = useNavigate();
  return (
    <div className={`card cursor-pointer border shadow-sm ${PRIORITY_STYLES[task.priority] || 'bg-base-100'}`} onClick={() => {navigate(`/tasks/${task?.id}`)}}>
        <div className="card-body p-4 gap-2">
            <h3 className="font-semibold text-base text-gray-800">
                {task.title}
            </h3>

            <p className="text-sm text-gray-600">
                Assigned to: {task.assignedToUserName || 'Unknown User'}
            </p>
             <div className="flex justify-between items-center">
                <span className="text-sm text-gray-700">
                    <icon name="calendar-days" />
                    Due Date:
                </span>

                <span className="text-sm font-semibold text-gray-800">
                    {new Date(task.dueDate ?? task.createdAt).toLocaleDateString()}
                </span>
            </div>
            <div className="flex justify-end">
                <span className="text-xs font-semibold text-gray-700">
                    {PRIORITY_NAMES[task.priority] || 'Unknown'}
                </span>
            </div>
        </div>
    </div>
  )
}

export default TaskCard