// app/(auth)/set-password/page.tsx
"use client";

import { Button, Input } from "antd";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FiArrowRight } from "react-icons/fi";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toastSuccess } from "@/utils/toast";
import { useRegisterUser } from "@/hooks/users/useUser";
import {useAuthStore} from "@/store/authStore";


const schema = yup
    .object({
        password: yup
            .string()
            .required("رمز عبور الزامی است.")
            .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد."),
        confirm: yup
            .string()
            .oneOf([yup.ref("password")], "تکرار رمز با رمز عبور یکسان نیست.")
            .required("تأیید رمز الزامی است."),
    })
    .required();
type FormValues = yup.InferType<typeof schema>;

export default function SetPasswordPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const phone = searchParams.get("phone") ?? "";
    const {user} = useAuthStore();

    const {
        control,
        handleSubmit,
        formState: { errors, isValid },
    } = useForm<FormValues>({
        mode: "onChange",
        defaultValues: { password: "", confirm: "" },
        resolver: yupResolver(schema),
    });


    const {
        mutateAsync: registerUser,
        isPending: isSubmitting,
    } = useRegisterUser();

    const onSubmit = async ({ password }: FormValues) => {
        try {
            await registerUser({ password });
            toastSuccess("ثبت‌نام با موفقیت انجام شد!");
            switch (user?.role) {
                case "admin":
                    router.replace("/dashboard/admin");
                    break;
                case "manager":
                    router.replace("/dashboard/manager");
                    break;
                default:
                    router.replace("/questionnaires/start");
            }
        } catch {
        }
    };

    return (
        <div className="relative sm:border-1 sm:border-gray-400/40 rounded-2xl bg-white flex flex-col items-center justify-center sm:px-20 sm:py-22">

            <button
                onClick={() => router.back()}
                className="cursor-pointer absolute top-4 right-4 text-gray-600 hover:text-gray-800 transition-colors"
                aria-label="بازگشت"
            >
                <FiArrowRight className="text-2xl" />
            </button>


            <div className="mb-12 flex flex-col items-center">
                <Image src="/logo.svg" alt="Company Logo" width={150} height={150} />
            </div>

            <h4 className="mb-2 text-lg font-bold">رمز عبور جدید را تعیین کنید</h4>
            <p className="mt-2 text-main-gray text-sm">
                برای تکمیل ثبت‌نام، یک رمز عبور حداقل ۸ کاراکتری انتخاب کنید.
            </p>

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="mt-6 w-full max-w-xs flex flex-col items-center space-y-6"
            >

                <Controller
                    name="password"
                    control={control}
                    render={({ field }) => (
                        <Input.Password
                            {...field}
                            size="large"
                            dir="rtl"
                            placeholder="رمز عبور"
                            status={errors.password ? "error" : undefined}
                        />
                    )}
                />
                {errors.password && (
                    <span className="text-red-500 text-xs">{errors.password.message}</span>
                )}


                <Controller
                    name="confirm"
                    control={control}
                    render={({ field }) => (
                        <Input.Password
                            {...field}
                            size="large"
                            dir="rtl"
                            placeholder="تأیید رمز عبور"
                            status={errors.confirm ? "error" : undefined}
                        />
                    )}
                />
                {errors.confirm && (
                    <span className="text-red-500 text-xs">{errors.confirm.message}</span>
                )}


                <Link
                    href={`/auth/otp?phone=${phone}&mode=register`}
                    className="text-main-blue text-xs hover:underline"
                >
                    برگشت به دریافت کد یک‌بارمصرف
                </Link>


                <Button
                    type="primary"
                    htmlType="submit"
                    block
                    size="large"
                    loading={isSubmitting}
                    disabled={!isValid}
                >
                    ثبت رمز عبور
                </Button>
            </form>
        </div>
    );
}
