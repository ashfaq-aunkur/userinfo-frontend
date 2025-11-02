import axios from "axios";

const API_BASE_URL = "http://localhost:3000";

export async function getUsers() {
    const res = await axios.get("http://localhost:3000/users");
    return res.data;
}

export async function createUser(formData: FormData) {
  const res = await axios.post("http://localhost:3000/users", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
}

export async function updateUser(formData: FormData) {
  const res = await axios.post("http://localhost:3000/users", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
}