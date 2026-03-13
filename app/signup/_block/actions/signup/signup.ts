import { BASE_URL } from "../constants";
import { SignUpParams, SignUpResponse } from "./type";

export async function signup(data: SignUpParams): Promise<SignUpResponse> {
  const response = await fetch(`${BASE_URL}/signup`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message);
  }

  return response.json();
}
