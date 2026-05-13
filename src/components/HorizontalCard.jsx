import React from "react";
import { useSelector } from "react-redux";

const HorizontalCard = (data) => {
  const userData = useSelector((state) => state.user.value);
  const cardData = data.data;
  let friendData;

  if (userData._id == cardData.fromUserId._id) {
    friendData = cardData.toUserId;
  } else {
    friendData = cardData.fromUserId;
  }

  return (
    <div>
      <ul className="list bg-base-100 rounded-box shadow-md border-2 border-black m-2">
        <li className="list-row">
          <div>
            <img
              className="size-10 rounded-box"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQz68b1g8MSxSUqvFtuo44MvagkdFGoG7Z7DQ&s"
            />
          </div>
          <div>
            <div>{friendData.name.toUpperCase()}</div>
            <div className="text-xs uppercase font-semibold opacity-60"></div>
          </div>
          {/* <button className="btn btn-square btn-ghost">
            <svg
              className="size-[1.2em]"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2"
                fill="none"
                stroke="currentColor"
              >
                <path d="M6 3L20 12 6 21 6 3z"></path>
              </g>
            </svg>
          </button>
          <button className="btn btn-square btn-ghost">
            <svg
              className="size-[1.2em]"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2"
                fill="none"
                stroke="currentColor"
              >
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
              </g>
            </svg>
          </button> */}
        </li>
      </ul>
    </div>
  );
};

export default HorizontalCard;
