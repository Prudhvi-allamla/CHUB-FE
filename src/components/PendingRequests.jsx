import axios from 'axios';
import React from 'react'
import { useDispatch } from 'react-redux';
import { removerequest } from '../utils/connectionsSlice';

const PendingRequests = ( {user}) => {
    const dispatch=useDispatch()
    console.log(user)
    const {name,gender}=user.fromUserId;


const handleAccept=async()=>{
    try{
        const res=await axios.post("http://localhost:5000/request/review/accept/"+user.fromUserId._id,
        {}
        ,{withCredentials:true})
        dispatch(removerequest(user.fromUserId._id ))


        

    }catch(err){

    }

    
}




    return (
        <div>

            <ul className="list bg-base-100 rounded-box shadow-md m-4 ">


                <li className="list-row">
                  
                    <div>
                        <img className="size-10 rounded-box" src={gender=="Female" ? "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvF73PAxKzlXnR2NPQ_-A40e4WWCrtPhsuSg&s":"https://img.freepik.com/free-vector/smiling-young-man-illustration_1308-173524.jpg" } /></div>
                    <div className="list-col-grow">
                        <div>{name}</div>
                        <div className="text-xs uppercase font-semibold opacity-60">Remaining Reason</div>
                    </div>
                    <button className="btn btn-active btn-error">Reject</button>
                    <button className="btn btn-active btn-accent" onClick={handleAccept}>Accept</button>
                </li>

              

               
            </ul>
        </div>
    )
}

export default PendingRequests
