// app/(auth)/password/page.tsx
"use client";

import { Button, Input } from "antd";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FiArrowRight } from "react-icons/fi";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import {toastError} from "@/utils/toast";
import { useSendOtp} from "@/hooks/users/useUser";
import {useAuthStore} from "@/store/authStore";
import {useEffect} from "react";
import {useLoginPassword} from "@/hooks/auth/useAuth";

const schema = yup.object({
    password: yup
        .string()
        .required("رمز عبور الزامی است.")
        .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد."),
});
type FormValues = yup.InferType<typeof schema>;

export default function PasswordPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const phone = searchParams.get("phone") ?? "";
    const {user} = useAuthStore()
    const {
        control,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<FormValues>({
        defaultValues: { password: "" },
        resolver: yupResolver(schema),
    });


    const {
        mutateAsync: loginPw,
        isPending: isSubmitting,
    } = useLoginPassword();

    const {
        mutateAsync: sendOtp,
    } = useSendOtp();


    useEffect(() => {
        if (!user?.role) return;
        switch (user?.role) {
            case "admin":
                router.replace("/dashboard/admin");
                break;
            case "manager":
                router.replace("/dashboard/manager");
                break;
            default:
                router.replace("/dashboard/user");
        }
    }, [user?.role, router]);

    const onSubmit = async (data: FormValues) => {
        try {
            await loginPw({ username: phone, password: data.password })
        } catch{
        }
    };

    const handleSendOtp = () => {
        sendOtp({ username: phone }).catch(() => toastError("ارسال کد ناموفق بود"));
    };

    const passwordValue = watch("password");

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

            <h4 className="mb-2 text-lg font-bold">رمز عبور را وارد کنید</h4>
            <p className="mt-2 text-main-gray text-sm">
                شمارهٔ همراه {phone} در سیستم یافت شد.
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
                            placeholder="••••••••"
                            status={errors.password ? "error" : undefined}
                        />
                    )}
                />
                {errors.password && (
                    <span className="text-red-500 text-xs">{errors.password.message}</span>
                )}


                <div className="text-xs text-center">
                    <span>شماره موبایل اشتباه است؟ </span>
                    <button
                        type="button"
                        onClick={() => router.push("/auth")}
                        className="cursor-pointer text-main-blue hover:underline"
                    >
                        ویرایش
                    </button>
                </div>

                <Link
                    href={`/auth/otp?phone=${phone}&mode=login`}
                    onClick={handleSendOtp}
                    className="text-main-blue text-xs hover:underline"
                >
                    ورود با کد یک‌بارمصرف
                </Link>

                <Button
                    type="primary"
                    htmlType="submit"
                    block
                    size="large"
                    loading={isSubmitting}
                    disabled={!passwordValue}
                >
                    ورود
                </Button>
            </form>
        </div>
    );
}
