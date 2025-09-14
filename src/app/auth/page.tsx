"use client";

import { Form, Input, Button } from "antd";
import Image from "next/image";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { FiArrowRight } from "react-icons/fi";
import { useRouter } from "next/navigation";
import { useVerifyUser } from "@/hooks/users/useUser";
import {toastError} from "@/utils/toast";


const schema = yup.object({
    phone: yup
        .string()
        .required("شماره موبایل الزامی است.")
        .matches(/^(\+98|0)?9\d{9}$/, "شماره موبایل معتبر نیست."),
});
type FormValues = yup.InferType<typeof schema>;

export default function LoginPage() {
    const router = useRouter();

    const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<FormValues>({
        defaultValues: { phone: "" },
        resolver: yupResolver(schema),
    });
    const verifyUser = useVerifyUser();
    const onSubmit = async (data: FormValues) => {
        try {
            const res = await verifyUser.mutateAsync({ username: data.phone });
            if (res.system_user) {
                router.push(`/auth/password?phone=${data.phone}`);
            } else {
                router.push(`/auth/otp?phone=${data.phone}&mode=register`);
            }
        } catch (err) {
            console.log(err)
            toastError("خطا در ارتباط با سرور. دوباره تلاش کنید.");
        }
    };

    return (
        <div className="relative sm:border-1 sm:border-gray-400/40 rounded-2xl bg-white flex flex-col items-center justify-center sm:px-20 sm:py-22">

            <button
                onClick={() => router.back()}
                aria-label="بازگشت"
                className="cursor-pointer absolute top-4 right-4 text-gray-600 hover:text-gray-800 transition-colors"
            >
                <FiArrowRight className="text-2xl" />
            </button>


            <div className="mb-16 flex flex-col items-center">
                <Image src="/logo.svg" alt="Company Logo" width={150} height={150} />
            </div>

            <h4 className="!mb-2 text-lg font-bold">ورود و ثبت‌نام</h4>

            <p className="mt-4 text-right text-main-gray text-sm">
                خوش آمدید، لطفاً شماره موبایل خود را وارد کنید.
            </p>


            <form
                onSubmit={handleSubmit(onSubmit)}
                className="mt-4 w-full max-w-xs space-y-4"
            >
                <Controller
                    name="phone"
                    control={control}
                    render={({ field }) => (
                        <Form.Item
                            validateStatus={errors.phone ? "error" : undefined}
                            help={errors.phone?.message}
                            className="mb-0"
                        >
                            <Input
                                {...field}
                                size="large"
                                dir="rtl"
                                placeholder="09123456789"
                            />
                        </Form.Item>
                    )}
                />

                <Button
                    className="!mt-5 !text-sm !font-bold"
                    type="primary"
                    htmlType="submit"
                    size="large"
                    block
                    loading={isSubmitting}>
                    تأیید و ادامه
                </Button>
            </form>
        </div>
    );
}
