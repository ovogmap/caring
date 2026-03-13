import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useFormContext } from "react-hook-form";
import { SignUpFormValues } from "../schema";

export default function PasswordField() {
  const {
    register,
    formState: { errors },
  } = useFormContext<SignUpFormValues>();

  const descriptionMessage =
    errors.password?.message ??
    "대문자, 소문자, 숫자, 특수문자를 포함해 최대 20자";
  return (
    <Field data-invalid={!!errors.password} className="gap-1">
      <FieldLabel htmlFor="password-input">비밀번호</FieldLabel>
      <Input
        type="password"
        id="password-input"
        {...register("password")}
        placeholder="비밀번호를 입력하세요"
        aria-invalid={!!errors.password}
      />
      <FieldDescription>{descriptionMessage}</FieldDescription>
    </Field>
  );
}
