export interface CheckUserIdParams {
  userId: string;
}

export interface CheckUserIdResponse {
  code: number;
  data: {
    available: boolean;
    userId: string;
  };
}
