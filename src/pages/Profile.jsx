import React from "react";
import { useSelector } from "react-redux";

const Profile = () => {
  const user = useSelector((state) => state.user.value);
  console.log(user);
  const handleEditProfile = () => {};
  if (!user) {
    return <div>loading</div>;
  }

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="card bg-base-100 w-96 shadow-sm">
        <figure>
          {user.gender == "Female" && (
            <img
              className="w-50 rounded-full h-50"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvF73PAxKzlXnR2NPQ_-A40e4WWCrtPhsuSg&s"
            />
          )}
          {user.gender == "Male" && (
            <img
              className="rounded-full w-50 h-50"
              src="https://img.freepik.com/free-vector/smiling-young-man-illustration_1308-173524.jpg"
            />
          )}
        </figure>
        <div className="card-body">
          <h2 className="card-title">{user.name.toUpperCase()}</h2>
          <p>
            {user.gender} , {user.email}
          </p>
          <div className="card-actions justify-end">
            <button className="btn btn-primary" onClick={handleEditProfile}>
              Edit Profile{" "}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
