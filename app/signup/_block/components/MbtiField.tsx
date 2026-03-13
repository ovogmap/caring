import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useFormContext } from "react-hook-form";
import { SignUpFormValues } from "../schema";

export default function MbtiField() {
  const {
    register,
    formState: { errors },
  } = useFormContext<SignUpFormValues>();

  return (
    <Field data-invalid={!!errors.mbti} className="gap-1">
      <FieldLabel htmlFor="mbti-input">MBTI</FieldLabel>
      <Input
        id="mbti-input"
        {...register("mbti")}
        placeholder="MBTI 유형을 입력하세요"
        aria-invalid={!!errors.mbti}
      />
      {errors.mbti?.message && (
        <FieldDescription>{errors.mbti?.message as string}</FieldDescription>
      )}
    </Field>
  );
}
