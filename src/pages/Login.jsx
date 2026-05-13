import React, { useEffect } from "react";

import { useState } from "react";
import axios from "axios";
import { useSelector, useDispatch } from "react-redux";
import { adduser } from "../utils/userslice";
import { Link, useNavigate } from "react-router";
import { CHUBLOGO } from "../utils/constants";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [emailId, setEmailId] = useState("prudhvi@gmail.com");
  const [password, setPassword] = useState("prudhvi@1234");
  const [errorMessage, setErrorMessage] = useState(null);

  const user = useSelector((state) => state.user.value);

  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user, navigate]);
  const navigatetoSignup = () => {
    navigate("/signup");
  };

  const handleLogin = async () => {
    try {
      setErrorMessage(null);

      const userdata = await axios.post(
        "http://localhost:5000/login",
        {
          email: emailId,
          password: password,
        },
        {
          withCredentials: true,
        },
      );

      if (userdata.status === 200) {
        dispatch(adduser(userdata.data));
        navigate("/");
      }
    } catch (err) {
      setErrorMessage("invalid crediationals");
    }
  };

  return (
    <div className="flex justify-center h-screen items-center">
      <div className="card bg-base-100 w-96 shadow-sm">
        <figure className="px-10 pt-10  flex justify-center">
          <img src={CHUBLOGO} alt="Shoes" className="rounded-xl w-40" />
        </figure>
        <div className="card-body items-center text-center">
          <h2 className="card-title">Login</h2>

          <input
            type="text"
            className="input"
            value={emailId}
            placeholder="Enter email"
            onChange={(e) => setEmailId(e.target.value)}
          />

          <input
            type="text"
            className="input"
            value={password}
            placeholder="password"
            onChange={(e) => setPassword(e.target.value)}
          />
          {errorMessage && <p>{errorMessage}</p>}

          <div className="card-actions">
            <button className="btn btn-primary" onClick={handleLogin}>
              Login
            </button>
          </div>
          <div>
            <Link to="/signup" className="flex">
              dont have a account !<p className=" text-red-700"> click here</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
