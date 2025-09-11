import api from "../api/axios";

export async function createUser(payload: {
  name: string;
  email: string;
  password: string;
}) {
  const response = await api.post("/users", payload);
  return response.data;
}
