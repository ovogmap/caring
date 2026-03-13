import { BASE_URL } from "../constants";
import { CheckUserIdParams, CheckUserIdResponse } from "./type";

export async function checkUserId(
  params: CheckUserIdParams
): Promise<CheckUserIdResponse> {
  const response = await fetch(`${BASE_URL}/users/check-id/${params.userId}`);

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message);
  }

  return response.json();
}
