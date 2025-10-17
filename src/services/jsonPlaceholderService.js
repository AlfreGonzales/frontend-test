const apiUrl = import.meta.env.VITE_API_URL;

export const getUsers = async () => {
  try {
    const res = await fetch(`${apiUrl}/users`);
    if (!res.ok) throw new Error("Error fetching");
    return await res.json();
  } catch (error) {
    throw new Error("Error fetching");
  }
};

export const getUserPosts = async (userId) => {
  try {
    const res = await fetch(`${apiUrl}/posts?userId=${userId}`);
    if (!res.ok) throw new Error("Error fetching");
    return await res.json();
  } catch (error) {
    throw new Error("Error fetching");
  }
};

export const getPost = async (postId) => {
  try {
    const res = await fetch(`${apiUrl}/posts/${postId}`);
    if (!res.ok) throw new Error("Error fetching");
    return await res.json();
  } catch (error) {
    throw new Error("Error fetching");
  }
};

export const getPostComments = async (postId) => {
  try {
    const res = await fetch(`${apiUrl}/comments?postId=${postId}`);
    if (!res.ok) throw new Error("Error fetching");
    return await res.json();
  } catch (error) {
    throw new Error("Error fetching");
  }
};
