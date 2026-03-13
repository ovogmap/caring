import { z } from "zod";

export const signUpSchema = z
  .object({
    userId: z
      .string()
      .regex(
        /^(?=.*[a-zA-Z])(?=.*[0-9])[a-zA-Z0-9]+$/,
        "영문, 숫자를 포함해 입력해주세요."
      )
      .max(20, "20자 이내로 입력해주세요."),
    checkDuplicate: z.boolean().refine((value) => value, {
      message: "이미 등록된 아이디입니다.",
    }),
    password: z
      .string()
      .regex(
        /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[^A-Za-z0-9]).+$/,
        "대문자, 소문자, 숫자, 특수문자를 포함해 입력해 주세요."
      )
      .max(20, "20자 이내로 입력해주세요."),
    confirmPassword: z
      .string()
      .regex(
        /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[^A-Za-z0-9]).+$/,
        "대문자, 소문자, 숫자, 특수문자를 포함해 입력해 주세요."
      )
      .max(20, "20자 이내로 입력해주세요."),
    gender: z.enum(["MALE", "FEMALE"], {
      error: "성별을 선택해 주세요.",
    }),
    mbti: z
      .string()
      .regex(/^[EI][NS][FT][PJ]$/, "예: ENFP, ISTJ 형식으로 입력해 주세요."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "비밀번호가 일치하지 않습니다.",
    path: ["confirmPassword"],
  });

export type SignUpFormValues = z.infer<typeof signUpSchema>;
