import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useMutation } from "@tanstack/react-query";
import { useFormContext } from "react-hook-form";
import { checkUserId } from "../actions/checkUserId/checkUserId";
import { SignUpFormValues } from "../schema";

const DEFAULT_DESCRIPTION = "영문, 숫자를 포함해 최대 20자 이내";
const AVAILABLE_MESSAGE = "사용 가능한 아이디입니다.";
const DUPLICATE_MESSAGE = "이미 등록된 아이디입니다.";

export default function UserIdField() {
  const {
    register,
    formState: { errors },
    setError,
    clearErrors,
    getValues,
    setValue,
    watch,
    trigger,
  } = useFormContext<SignUpFormValues>();
  const isIdAvailable = watch("checkDuplicate");

  const { mutate: checkUserIdMutation } = useMutation({
    mutationFn: checkUserId,
  });

  const handleCheckDuplicate = async () => {
    const userId = getValues("userId");
    const isValid = await trigger("userId");

    // 유효성 검사 실패 시 다음 로직 수행 하지 않도록 함.
    if (!isValid) return;

    checkUserIdMutation(
      { userId },
      {
        onSuccess: (data) => {
          if (data.data.available) {
            setValue("checkDuplicate", true);
            clearErrors("userId");
            clearErrors("checkDuplicate");
          } else {
            setValue("checkDuplicate", false);
            setError("userId", { message: DUPLICATE_MESSAGE });
          }
        },
        onError: (error) => {
          console.error("onError", error);
          setValue("checkDuplicate", false);
        },
      }
    );
  };

  const descriptionMessage = (() => {
    if (errors.userId?.message) return errors.userId.message as string;
    if (isIdAvailable) return AVAILABLE_MESSAGE;
    return DEFAULT_DESCRIPTION;
  })();

  return (
    <Field data-invalid={!!errors.userId} className="gap-1">
      <FieldLabel htmlFor="userId">아이디</FieldLabel>
      <div className="w-full flex gap-2">
        <Input
          id="userId"
          {...register("userId", {
            onChange: () => {
              clearErrors("userId");
              clearErrors("checkDuplicate");
              if (isIdAvailable) {
                setValue("checkDuplicate", false);
              }
            },
          })}
          placeholder="아이디를 입력하세요"
          aria-invalid={!!errors.userId}
        />
        <Button
          type="button"
          variant="outline"
          className="text-black"
          onClick={handleCheckDuplicate}
        >
          중복확인
        </Button>
      </div>
      <FieldDescription>{descriptionMessage}</FieldDescription>
    </Field>
  );
}
