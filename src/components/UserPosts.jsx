import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getUserPosts } from "../services/jsonPlaceholderService";

export default function UserPosts() {
  const navigate = useNavigate();

  const [posts, setPosts] = useState([]);
  const { userId } = useParams();

  useEffect(() => {
    getUserPosts(userId)
      .then((data) => setPosts(data))
      .catch((error) => console.error("Error loading posts", error));
  }, []);

  const handleClick = (postId) => {
    navigate(`/posts/${postId}/comments`);
  };

  return (
    <>
      <h1>User Posts</h1>
      {posts.length ? (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
          {posts.map((post) => (
            <div
              key={post.id}
              style={{
                width: "300px",
                padding: "15px",
                borderRadius: "15px",
                backgroundColor: "#d4b1b1ff",
                cursor: "pointer",
              }}
              onClick={() => handleClick(post.id)}
            >
              <span style={{ fontWeight: "bold" }}>Title: </span>
              {post.title}
            </div>
          ))}
        </div>
      ) : (
        <div>LOADING ...</div>
      )}
    </>
  );
}
