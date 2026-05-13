import React from 'react'
import { useSelector } from 'react-redux'
import PendingRequests from '../components/PendingRequests'
const Requests = () => {

    const requestData = useSelector((state) => state.connections.requests)
    console.log(requestData)

    if (requestData=="no connections yet!!!") {
        return (<div> no connections </div>)
    }
    if(!requestData){
        return(<div>loading



            
        </div>)
    }
    return (
        <div className='flex justify-center'>
            <div className=' w-100 justify-center'>
                {requestData.map((req) => (
                    <PendingRequests key={req._id} user={req} />
                ))
                }
            </div>
        </div>
    )
}

export default Requests
