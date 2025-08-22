// src/components/home/ContactUsSection.tsx
"use client";

import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Form, Input, Button } from "antd";
import Image from "next/image";
import { getStr, isRecord } from "@/utils/functions";
import { toastSuccess } from "@/utils/toast";
import { useCreateContactMessage } from "@/hooks/contacts/useContactMessages";

const schema = yup.object({
    name: yup.string().required("لطفاً نام و نام خانوادگی را وارد کنید"),
    phone: yup
        .string()
        .required("لطفاً شماره همراه را وارد کنید")
        .matches(/^09\d{9}$/, "شماره همراه باید با 09 شروع شده و 11 رقمی باشد"),
    message: yup.string().required("لطفاً پیام خود را بنویسید"),
});

type FormValues = yup.InferType<typeof schema>;

interface ContactUsSectionProps {
    data?: unknown;
}

export default function ContactUsSection({ data }: ContactUsSectionProps) {
    const messageJson = isRecord(data) ? data : {};
    const title = getStr(messageJson, "message_title", "پیام بگذارید");

    const createMut = useCreateContactMessage();

    const {
        control,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<FormValues>({
        resolver: yupResolver(schema),
        defaultValues: { name: "", phone: "", message: "" },
    });

    const onSubmit = async (vals: FormValues) => {
        try {
            await createMut.mutateAsync({
                full_name: vals.name,
                phone_number: vals.phone,
                message: vals.message,
            });
            toastSuccess("پیام شما با موفقیت ارسال شد");
            reset();
        } catch {
        }
    };

    return (
        <section className="mt-10 mx-auto max-w-7xl px-4 pt-20 pb-16">
            <div className="flex flex-col-reverse md:flex-row">
                <div className="w-full md:w-1/2">
                    <h2 className="mb-6 text-right font-modam text-xl font-bold md:text-2xl">
                        {title}
                    </h2>

                    <Form layout="vertical" onFinish={handleSubmit(onSubmit)} className="text-right">
                        {/* نام */}
                        <Form.Item
                            label="نام و نام خانوادگی"
                            validateStatus={errors.name ? "error" : ""}
                            help={errors.name?.message}
                        >
                            <Controller
                                name="name"
                                control={control}
                                render={({ field }) => (
                                    <Input {...field} placeholder="نام و نام خانوادگی" size="large" />
                                )}
                            />
                        </Form.Item>

                        {/* شماره همراه */}
                        <Form.Item
                            label="شماره همراه"
                            validateStatus={errors.phone ? "error" : ""}
                            help={errors.phone?.message}
                        >
                            <Controller
                                name="phone"
                                control={control}
                                render={({ field }) => (
                                    <Input
                                        {...field}
                                        dir="rtl"
                                        size="large"
                                        maxLength={11}
                                        placeholder="09129612579"
                                        onChange={(e) => {
                                            const digits = e.target.value.replace(/\D/g, "").slice(0, 11);
                                            field.onChange(digits);
                                        }}
                                    />
                                )}
                            />
                        </Form.Item>

                        {/* پیام */}
                        <Form.Item
                            label="پیام"
                            validateStatus={errors.message ? "error" : ""}
                            help={errors.message?.message}
                        >
                            <Controller
                                name="message"
                                control={control}
                                render={({ field }) => (
                                    <Input.TextArea {...field} rows={5} placeholder="پیام خود را اینجا بنویسید…" />
                                )}
                            />
                        </Form.Item>

                        <Form.Item>
                            <Button
                                type="primary"
                                htmlType="submit"
                                loading={isSubmitting || createMut.isPending}
                                className="w-32"
                            >
                                ارسال
                            </Button>
                        </Form.Item>
                    </Form>
                </div>

                <div className="relative h-120 w-full md:w-1/2 md:order-2">
                    <Image src="/Traveller.png" alt="traveller" fill className="object-contain" priority />
                </div>
            </div>
        </section>
    );
}
