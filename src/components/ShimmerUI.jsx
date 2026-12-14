import React from 'react'

const ShimmerUI = () => {
    return (
        <div flex flex-row>
            <div className="flex w-52 flex-col gap-4 justify-around mx-auto my-20px">

            <div className="skeleton h-32 w-full"></div>
            <div className="skeleton h-4 w-28"></div>
            <div className="skeleton h-4 w-full"></div>
            <div className="skeleton h-4 w-full"></div>
        </div>
        <div className="flex w-52 flex-col gap-4 justify-around mx-auto my-20px">
            
            <div className="skeleton h-32 w-full"></div>
            <div className="skeleton h-4 w-28"></div>
            <div className="skeleton h-4 w-full"></div>
            <div className="skeleton h-4 w-full"></div>
        </div>
        </div>
        
    )
}

export default ShimmerUI