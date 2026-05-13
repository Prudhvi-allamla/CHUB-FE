import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router";
import { CHUBLOGO } from "../utils/constants";
import axios from "axios";
import { adduser } from "../utils/userslice";
import { setFeedConnection, setrequests } from "../utils/connectionsSlice";

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.value);
  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  const handleLogout = async () => {
    try {
      const logoutres = await axios.post(
        "http://localhost:5000/logout",
        {},
        {
          withCredentials: true,
        },
      );

      dispatch(setrequests(null));
      dispatch(setFeedConnection(null));
      dispatch(adduser(null));
      navigate("/login");
    } catch (err) {}
  };
  const handleRequests = async () => {
    try {
      const res = await axios.get("http://localhost:5000/user/request", {
        withCredentials: true,
      });
      console.log(res);
      dispatch(setrequests(res.data));
      navigate("/requests");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="flex-1 w-10">
        <Link to="/" className="btn btn-ghost text-xl">
          <img src={CHUBLOGO} className="w-20"></img>
        </Link>
      </div>
      <div className="flex gap-2">
        <button className="btn btn-secondary" onClick={handleRequests}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2.5"
            stroke="currentColor"
            className="size-[1.2em]"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
            />
          </svg>
          Like
        </button>

        <div className="dropdown dropdown-end flex items-center">
          {user && <p className="mx-5">{user?.name}</p>}
          <div
            tabIndex="0"
            role="button"
            className="btn btn-ghost btn-circle avatar"
          >
            <div className="w-10 rounded-full">
              <img
                alt="Tailwind CSS Navbar component"
                src="https://res.cloudinary.com/dfrlwuzeo/image/upload/v1776402826/Screenshot_2026-04-17_104023_ht5ul8.png"
              />
            </div>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <Link to="/profile">Profile</Link>
            </li>
            <li>
              <Link to="/connections">Connections</Link>
            </li>
            <li onClick={handleLogout}>
              <a>Logout</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
