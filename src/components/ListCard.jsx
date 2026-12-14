import React from 'react'
import { useNavigate } from 'react-router-dom';

const ListCard = ({ item}) => {
    const navigate = useNavigate();
    const handleRedirection = () => {
        if(!item) return null;
        if(item.projectName) {
            navigate(`/projects/${item.id}`)
        } else {
            item.title && navigate(`/tasks/${item.id}`)
        }

    }
    return (
        <li className="list-row flex justify-between items-center m-5 p-4 border-b text-white border-gray-200 bg-emerald-900">
            <div>
                <div>{item?.projectName ? item?.projectName : item?.title}</div>
                <div className="text-xs uppercase font-semibold opacity-60">{item?.description}</div>
            </div>
            <div>
                <button className="btn btn-sm btn-outline" onClick={handleRedirection}>
                    View Details
                </button>
            </div>
        </li>
    )
}

export default ListCard