import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Controller, useFormContext } from "react-hook-form";
import { SignUpFormValues } from "../schema";

export default function GenderRadioField() {
  const {
    control,
    clearErrors,
    formState: { errors },
  } = useFormContext<SignUpFormValues>();

  const descriptionMessage = (() => {
    if (errors.gender?.message) return errors.gender.message as string;
  })();
  return (
    <Field className="gap-1" data-invalid={!!errors.gender}>
      <FieldLabel htmlFor="gender">성별</FieldLabel>
      <Controller
        control={control}
        name="gender"
        render={({ field }) => (
          <RadioGroup
            className="w-full grid grid-cols-2 gap-4"
            id="gender"
            value={field.value}
            onValueChange={(value) => {
              field.onChange(value);
              clearErrors("gender");
            }}
          >
            <div className="flex items-center gap-3">
              <RadioGroupItem
                value="MALE"
                id="gender-male"
                aria-invalid={!!errors.gender}
              />
              <Label htmlFor="gender-male" aria-invalid={!!errors.gender}>
                남성
              </Label>
            </div>
            <div className="flex items-center gap-3">
              <RadioGroupItem
                value="FEMALE"
                id="gender-female"
                aria-invalid={!!errors.gender}
              />
              <Label htmlFor="gender-female" aria-invalid={!!errors.gender}>
                여성
              </Label>
            </div>
          </RadioGroup>
        )}
      />
      <FieldDescription>{descriptionMessage}</FieldDescription>
    </Field>
  );
}
