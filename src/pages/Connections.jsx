import React, { useEffect } from "react";
import HorizontalCard from "../components/HorizontalCard";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addFriendsConnections } from "../utils/connectionsSlice";

const Connections = () => {
  const connectionsData = useSelector(
    (state) => state.connections.friendsConnections,
  );
  const dispatch = useDispatch();
  const fetchFriendsConnections = async () => {
    const res = await axios.get("http://localhost:5000/user/friends", {
      withCredentials: true,
    });

    dispatch(addFriendsConnections(res.data));
  };

  useEffect(() => {
    fetchFriendsConnections();
  }, []);
  if (!connectionsData) {
    return <div>Loading</div>;
  }

  return (
    <div className="flex justify-center">
      <div className="w-100">
        <div className=" flex justify-center p-4 m-4 font-bold">
          MY CONNECTIONS
        </div>
        {connectionsData.map((data) => (
          <HorizontalCard key={data._id} data={data} />
        ))}
      </div>
    </div>
  );
};

export default Connections;
