import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPost, getPostComments } from "../services/jsonPlaceholderService";

export default function PostComments() {
  const { postId } = useParams();
  const user = localStorage.getItem("user");

  const [post, setPost] = useState({});
  const [comments, setComments] = useState([]);

  useEffect(() => {
    getPost(postId)
      .then((data) => setPost(data))
      .catch((error) => console.error("Error loading post", error));

    getPostComments(postId)
      .then((data) => setComments(data))
      .catch((error) => console.error("Error loading comments", error));
  }, []);

  return (
    <>
      {post == {} || comments.length ? (
        <>
          <h1>Title Post</h1>
          <h3>{post.title}</h3>
          <h1>Post Content</h1>
          <h3>{post.body}</h3>
          <h1>User name</h1>
          <h3>{user}</h3>
          <h1>Post Comments</h1>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
            {comments.map((comment) => (
              <div
                key={comment.id}
                style={{
                  width: "300px",
                  padding: "15px",
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: "15px",
                  backgroundColor: "#d4b1b1ff",
                }}
              >
                <span style={{ fontWeight: "bold" }}>Email: </span>
                {comment.email}
                <span style={{ fontWeight: "bold" }}>Title: </span>
                {comment.body}
              </div>
            ))}
          </div>
        </>
      ) : (
        <div>LOADING ...</div>
      )}
    </>
  );
}
