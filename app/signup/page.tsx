"use client";

import { FormProvider, useForm } from "react-hook-form";
import { SignUpFormValues, signUpSchema } from "./_block/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import UserIdField from "./_block/components/UserIdField";
import PasswordField from "./_block/components/PasswordField";
import ConfirmPasswordField from "./_block/components/ConfirmPasswordField";
import GenderRadioField from "./_block/components/GenderRadioField";
import MbtiField from "./_block/components/MbtiField";
import Footer from "./_block/components/Footer";
import Header from "./_block/components/Header";
import { useMutation } from "@tanstack/react-query";
import { signup } from "./_block/actions/signup/signup";
import { toast } from "sonner";

export default function SignUpPage() {
  const form = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    mode: "onSubmit",
    defaultValues: {
      userId: "",
      checkDuplicate: false,
      password: "",
      confirmPassword: "",
      gender: undefined,
      mbti: "",
    },
  });
  const { handleSubmit } = form;

  const { mutate: signupMutation } = useMutation({
    mutationFn: signup,
  });

  const onSubmit = handleSubmit((data) => {
    const { userId, password, gender, mbti } = data;
    signupMutation(
      { userId, password, gender, mbti },
      {
        onSuccess: () => {
          toast.success("회원가입이 완료되었습니다.");
        },
        onError: (error) => {
          console.error(error);
        },
      }
    );
  });

  return (
    <FormProvider {...form}>
      <main className="flex min-h-screen items-center justify-center">
        <form
          onSubmit={onSubmit}
          className="w-full max-w-[416px] rounded-xl border bg-card shadow-lg"
        >
          <div className="w-full flex flex-col gap-5 p-6">
            <Header />
            <div className="w-full flex flex-col gap-6">
              <UserIdField />
              <PasswordField />
              <ConfirmPasswordField />
              <GenderRadioField />
              <MbtiField />
            </div>
          </div>
          <Footer />
        </form>
      </main>
    </FormProvider>
  );
}
