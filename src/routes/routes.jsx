import PostComments from "../components/PostComments";
import UserList from "../components/UserList";
import UserPosts from "../components/UserPosts";

export const routes = [
  { path: "/", element: <UserList /> },
  { path: "/users/:userId/posts", element: <UserPosts /> },
  { path: "/posts/:postId/comments", element: <PostComments /> },
];
