import React, { useEffect, useState } from "react";
import { getUsers } from "../services/jsonPlaceholderService";
import { useNavigate } from "react-router-dom";

export default function UserList() {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);

  useEffect(() => {
    getUsers()
      .then((data) => setUsers(data))
      .catch((error) => console.error("Error loading users", error));
  }, []);

  const handleClick = (user) => {
    localStorage.setItem("user", user.name);
    navigate(`/users/${user.id}/posts`);
  };

  return (
    <>
      <h1>UserList</h1>
      {users.length ? (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
          {users.map((user) => (
            <div
              key={user.id}
              style={{
                width: "300px",
                padding: "15px",
                display: "flex",
                flexDirection: "column",
                borderRadius: "15px",
                backgroundColor: "#d4b1b1ff",
                cursor: "pointer",
              }}
              onClick={() => handleClick(user)}
            >
              <span style={{ fontWeight: "bold" }}>Name: </span>
              {user.name}
              <span style={{ fontWeight: "bold" }}>Email: </span>
              {user.email}
            </div>
          ))}
        </div>
      ) : (
        <div>LOADING ...</div>
      )}
    </>
  );
}
