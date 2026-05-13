import React, { useState } from "react";
import { CHUBLOGO } from "../utils/constants";
import axios from "axios";
import { useDispatch } from "react-redux";
import { adduser } from "../utils/userslice";
import { Link, useNavigate } from "react-router";
const Signup = () => {
  const [name, setname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [gender, setGender] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSignupForm = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/signup",
        {
          name: name,
          email: email,
          password: password,
          gender: gender,
        },
        {
          withCredentials: true,
        },
      );

      console.log(res);
      dispatch(adduser(res.data));
      navigate("/");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <div className="flex justify-center h-screen items-center">
        <div className="card bg-base-100 w-96 shadow-sm">
          <figure className="px-10 pt-10  flex justify-center">
            <img src={CHUBLOGO} alt="Shoes" className="rounded-xl w-40" />
          </figure>
          <div className="card-body items-center text-center">
            <h2 className="card-title  p-4">Create Your Account</h2>
            <input
              type="text"
              placeholder="Enter your Name "
              className="input  my-2"
              onChange={(e) => setname(e.target.value)}
            />
            <input
              type="text"
              placeholder="Enter your EMAIL ID  "
              className="input my-2"
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="text"
              placeholder="SET YOUR PASSWORD"
              className="input my-2"
              onChange={(e) => setPassword(e.target.value)}
            />
            <div className="flex justify-between my-2">
              <div className="flex justify-end">
                <p> Gender : </p>
              </div>
              <div>
                <input
                  type="radio"
                  name="radio-4"
                  className="radio radio-primary"
                  value="Male"
                  checked={gender === "Male"}
                  onChange={(e) => setGender(e.target.value)}
                />{" "}
                <label>Male</label>
              </div>
              <div>
                <input
                  type="radio"
                  name="radio-4"
                  className="radio radio-primary"
                  value="Female"
                  checked={gender === "Female"}
                  onChange={(e) => setGender(e.target.value)}
                />
                <label>Female</label>
              </div>
            </div>
            <button
              className="btn btn-wide bg-primary"
              onClick={handleSignupForm}
            >
              Create Account
            </button>
            <div className="card-actions"></div>
            <Link to="/login" className="flex">Already have an Account ! <p className="text-red-600">click Here</p></Link>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Signup;
