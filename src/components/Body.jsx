import React, { useEffect } from "react";
import Navbar from "./Navbar";
import { Outlet, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { adduser } from "../utils/userslice";

const Body = () => {
  const user = useSelector((state) => state.user.value);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const fetchUser = async () => {
    if (!user) {
      try {
        const loggeduser = await axios.get("http://localhost:5000/profile", {
          withCredentials: true,
        });

        dispatch(adduser(loggeduser.data));
      } catch (err) {
        console.log(err);
        navigate("/login");
      }
    }
  };
  useEffect(() => {
    fetchUser();
  }, [user]);

  return (
    <>
      {user && <Navbar />}
      <Outlet />
    </>
  );
};

export default Body;
