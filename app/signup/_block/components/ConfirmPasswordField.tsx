import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useFormContext } from "react-hook-form";
import { SignUpFormValues } from "../schema";

export default function ConfirmPasswordField() {
  const {
    register,
    formState: { errors },
  } = useFormContext<SignUpFormValues>();
  const descriptionMessage =
    errors.confirmPassword?.message ??
    "대문자, 소문자, 숫자, 특수문자를 포함해 최대 20자";
  return (
    <Field data-invalid={!!errors.confirmPassword} className="gap-1">
      <FieldLabel htmlFor="confirm-password-input">비밀번호 확인</FieldLabel>
      <Input
        type="password"
        id="confirm-password-input"
        {...register("confirmPassword")}
        placeholder="비밀번호를 다시 입력하세요"
        aria-invalid={!!errors.confirmPassword}
      />
      <FieldDescription>{descriptionMessage}</FieldDescription>
    </Field>
  );
}
