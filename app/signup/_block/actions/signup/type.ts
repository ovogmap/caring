import { SignUpFormValues } from "../../schema";

export type SignUpParams = Omit<
  SignUpFormValues,
  "checkDuplicate" | "confirmPassword"
>;
export interface SignUpResponse {
  code: number;
  data: {
    userId: string;
  };
  message: string;
}
