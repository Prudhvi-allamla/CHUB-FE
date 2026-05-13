import axios from "axios";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import FeedCard from "../components/FeedCard";
import { setFeedConnection } from "../utils/connectionsSlice";

const Feed = () => {
  const user = useSelector((state) => state.user.value);
  const feedConnection = useSelector(
    (state) => state.connections.feedConnection,
  );
  const dispatch = useDispatch();

  const fetchFeed = async () => {
    if (!feedConnection) {
      const feedData = await axios.get("http://localhost:5000/feed", {
        withCredentials: true,
      });
      dispatch(setFeedConnection(feedData.data));
    }
  };

  useEffect(() => {
    fetchFeed();
  }, []);

  if (!feedConnection) return "";

  return (
    <div className="flex justify-center">
      <FeedCard user={feedConnection[0]} />
    </div>
  );
};

export default Feed;
