import axios from 'axios'
import React from 'react'
import { useDispatch } from 'react-redux'
import { removeConnection } from '../utils/connectionsSlice'


const FeedCard = ({user}) => {
    const dispatch= useDispatch()



const handleignore=async()=>{

    const res=await axios.post("http://localhost:5000/request/send/ignore/"+user._id,
        {},
        {withCredentials:true}
    )
    dispatch(removeConnection(user._id))
}


const handleCollab=async()=>{

    const res=await axios.post("http://localhost:5000/request/send/intrested/"+user._id,
        {},
        {withCredentials:true}
    )
    dispatch(removeConnection(user._id))
}



if(!user) return <div> no feed available </div>


    return (
        <div>
            <div className="card bg-base-300 w-96 shadow-sm">
                <figure>
                   {user.gender=="Female" && <img className='w-80'
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvF73PAxKzlXnR2NPQ_-A40e4WWCrtPhsuSg&s"
                        alt="Shoes" />} 
                    {user.gender=="Male" && <img
                        src="https://img.freepik.com/free-vector/smiling-young-man-illustration_1308-173524.jpg"
                        alt="Shoes" />} 
                   
                </figure>
                <div className="card-body">
                    <h2 className="card-title">{user.name}</h2>
                    <p>{user.gender} </p>
                    <div className="card-actions  flex justify-between">
                        <button className="btn btn-secondary" onClick={handleignore}>pass</button>
                        <button className="btn btn-primary" onClick={handleCollab}>Collab</button>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default FeedCard
