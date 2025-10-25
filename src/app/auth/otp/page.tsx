// app/(auth)/otp/page.tsx
"use client";

import {Button, Input} from "antd";
import Image from "next/image";
import Link from "next/link";
import {useRouter, useSearchParams} from "next/navigation";
import {FiArrowRight} from "react-icons/fi";
import {useEffect, useState} from "react";
import {Controller, useForm} from "react-hook-form";
import {yupResolver} from "@hookform/resolvers/yup";
import * as yup from "yup";
import {toastError, toastSuccess} from "@/utils/toast";
import {useSendOtp} from "@/hooks/users/useUser";
import {useAuthStore} from "@/store/authStore";
import {useLoginOtp} from "@/hooks/auth/useAuth";

const schema = yup.object({
    code: yup
        .string()
        .required("کد الزامی است.")
        .matches(/^\d{5}$/, "کد باید ۵ رقمی باشد."),
});
type FormValues = yup.InferType<typeof schema>;

export default function OtpPage() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const {user} = useAuthStore();
    const [hasLoggedIn, setHasLoggedIn] = useState(false);
    const phone = searchParams.get("phone") ?? "";
    const mode = searchParams.get("mode") ?? "login";

    const {
        mutateAsync: loginOtp,
        isPending: isSubmitting,
    } = useLoginOtp();

    const {
        mutateAsync: sendOtp,
        isPending: isSendingOtp,
    } = useSendOtp();

    const [seconds, setSeconds] = useState(120);
    useEffect(() => {
        if (seconds === 0) return;
        const t = setInterval(() => setSeconds((s) => s - 1), 1_000);
        return () => clearInterval(t);
    }, [seconds]);


    const {
        control,
        handleSubmit,
        watch,
        formState: {errors},
    } = useForm<FormValues>({
        defaultValues: {code: ""},
        resolver: yupResolver(schema),
    });

    const handleResend = () => {
        sendOtp({username: phone})
            .then(() => {
                toastSuccess("کد جدید ارسال شد");
                setSeconds(120);
            })
            .catch(() => toastError("ارسال مجدد ناموفق بود"));
    };


    const onSubmit = async (data: FormValues) => {
        try {
            await loginOtp({username: phone, otp: data.code});
            setHasLoggedIn(true);
        } catch {
        }
    };

    useEffect(() => {
        if (!hasLoggedIn) return;
        if (!user?.role) return;
        if (mode === "login") {
            switch (user.role) {
                case "admin":
                    router.replace("/dashboard/admin");
                    break;
                case "manager":
                    router.replace("/dashboard/manager");
                    break;
                default:
                    router.replace("/dashboard/user");
            }
        } else {
            router.push(`/auth/set-password?phone=${phone}`);
        }
    }, [hasLoggedIn, user?.role, mode, phone, router]);

    const codeValue = watch("code");

    return (
        <div
            className="relative sm:border-1 sm:border-gray-400/40 rounded-2xl bg-white flex flex-col items-center justify-center sm:px-20 sm:py-22">
            <button
                onClick={() => router.back()}
                className="cursor-pointer absolute top-4 right-4 text-gray-600 hover:text-gray-800 transition-colors"
                aria-label="بازگشت"
            >
                <FiArrowRight className="text-2xl"/>
            </button>


            <div className="mb-12 flex flex-col items-center">
                <Image src="/logo.svg" alt="Company Logo" width={150} height={150}/>
            </div>

            <h4 className="mb-2 text-lg font-bold">کد تأیید را وارد کنید</h4>
            <p className="mt-2 text-main-gray text-sm">
                کد تأیید برای شماره {phone} ارسال شد.
            </p>

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="mt-6 w-full max-w-xs flex flex-col items-center space-y-6"
            >
                <Controller
                    name="code"
                    control={control}
                    render={({field}) => (
                        <div className="flex justify-center">
                            <div className="ant-input-otp-ltr">
                                <Input.OTP
                                    {...field}
                                    length={5}
                                    size="large"
                                    status={errors.code ? "error" : undefined}
                                />
                            </div>
                        </div>
                    )}
                />
                {errors.code && (
                    <span className="text-red-500 text-xs">{errors.code.message}</span>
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


                {mode === "login" && (
                    <Link
                        href={`/auth/password?phone=${phone}`}
                        className="text-main-blue text-xs hover:underline"
                    >
                        ورود با رمز عبور
                    </Link>
                )}


                {seconds > 0 ? (
                    <p className="text-gray-500 text-xs">
                        {Intl.NumberFormat("fa-IR", {minimumIntegerDigits: 2}).format(
                            Math.floor(seconds / 60)
                        )}
                        :
                        {Intl.NumberFormat("fa-IR", {minimumIntegerDigits: 2}).format(
                            seconds % 60
                        )}{" "}
                        مانده تا دریافت مجدد کد
                    </p>
                ) : (
                    <button
                        type="button"
                        onClick={handleResend}
                        disabled={isSendingOtp}
                        className="cursor-pointer text-main-blue text-xs hover:underline"
                    >
                        ارسال مجدد کد
                    </button>
                )}


                <Button
                    type="primary"
                    htmlType="submit"
                    block
                    size="large"
                    loading={isSubmitting}
                    disabled={codeValue.length !== 5}
                >
                    تأیید
                </Button>
            </form>
        </div>
    );
}
