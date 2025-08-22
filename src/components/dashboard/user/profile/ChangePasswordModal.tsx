// src/components/profile/ChangePasswordModal.tsx
"use client";

import { useState, useEffect } from "react";
import { Modal, Button, Input, Form } from "antd";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { HiOutlineLockClosed } from "react-icons/hi2";
import {useChangePassword, useSendChangePassOtp} from "@/hooks/users/useUser";
import {toastSuccess} from "@/utils/toast";



const schema = yup.object({
    code: yup
        .string()
        .required("کد الزامی است")
        .matches(/^\d{5}$/, "کد باید دقیقا ۵ رقم باشد"),
    password: yup.string().min(8, "حداقل ۸ کاراکتر").required("رمز لازم است"),
    confirm: yup
        .string()
        .oneOf([yup.ref("password")], "رمزها یکسان نیستند")
        .required("تأیید رمز الزامی است"),
});
type FormVals = yup.InferType<typeof schema>;


function useCountdown(seconds = 120) {
    const [sec, setSec] = useState(seconds);
    useEffect(() => {
        if (sec === 0) return;
        const id = setInterval(() => setSec((s) => s - 1), 1000);
        return () => clearInterval(id);
    }, [sec]);
    return { sec, reset: () => setSec(seconds) };
}

type Props = { open: boolean; onClose: () => void };

export default function ChangePasswordModal({ open, onClose }: Props) {
    const { sec, reset } = useCountdown();
    const {
        control,
        handleSubmit,
        formState: { errors },
        reset: resetForm,
    } = useForm<FormVals>({ resolver: yupResolver(schema) });

    const sendOtp = useSendChangePassOtp();
    const changePass = useChangePassword();

    const [codeSent, setCodeSent] = useState(false);
    const handleSendCode = async () => {
        try {
            await sendOtp.mutateAsync();
            toastSuccess("کد با موفقیت ارسال شد");
            setCodeSent(true);
            reset();
        } catch {
        }
    };

    const onSubmit = async (vals: FormVals) => {
        try {
            await changePass.mutateAsync({
                otp: vals.code,
                new_password: vals.password,
            });
            toastSuccess("رمز عبور با موفقیت تغییر کرد");
            onClose();
            resetForm();
            setCodeSent(false);
        } catch {
        }
    };

    useEffect(() => {
        if (!open) {
            resetForm();
            setCodeSent(false);
        }
    }, [open, resetForm]);

    return (
        <Modal
            open={open}
            onCancel={onClose}
            footer={null}
            centered
            title="ویرایش کلمه عبور"
            className="change-pass-modal full-modal"
            destroyOnHidden
        >
            <Form layout="vertical" onFinish={handleSubmit(onSubmit)}>
                <div className="flex flex-col md:flex-row items-center gap-3">
                    <div className="w-full md:w-2/3">
                        <Form.Item
                            label="کد تأیید"
                            validateStatus={errors.code ? "error" : ""}
                            help={errors.code?.message}
                        >
                            <Controller
                                name="code"
                                control={control}
                                render={({ field }) => (
                                    <Input {...field} size="large" maxLength={5} placeholder="*****" />
                                )}
                            />
                        </Form.Item>
                    </div>
                    <div className="w-full md:w-1/3">
                        <Button
                            className="!py-[1.1rem]"
                            type="primary"
                            disabled={(sec > 0 && codeSent) || sendOtp.isPending}
                            loading={sendOtp.isPending}
                            onClick={handleSendCode}
                            block
                        >
                            {codeSent && sec > 0
                                ? `ارسال مجدد در ${sec}s`
                                : "ارسال کد"}
                        </Button>
                    </div>
                </div>


                <Form.Item
                    label="رمز جدید"
                    validateStatus={errors.password ? "error" : ""}
                    help={errors.password?.message}
                >
                    <Controller
                        name="password"
                        control={control}
                        render={({ field }) => (
                            <Input.Password
                                {...field}
                                size="large"
                                prefix={<HiOutlineLockClosed />}
                                placeholder="********"
                            />
                        )}
                    />
                </Form.Item>


                <Form.Item
                    label="تأیید رمز"
                    validateStatus={errors.confirm ? "error" : ""}
                    help={errors.confirm?.message}
                >
                    <Controller
                        name="confirm"
                        control={control}
                        render={({ field }) => (
                            <Input.Password {...field} prefix={<HiOutlineLockClosed />} size="large" placeholder="********" />
                        )}
                    />
                </Form.Item>

                <Button
                    htmlType="submit"
                    type="primary"
                    block
                    loading={changePass.isPending}>
                    ذخیره رمز جدید
                </Button>
            </Form>
        </Modal>
    );
}
