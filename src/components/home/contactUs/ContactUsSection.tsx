"use client";

import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Form, Input, Button } from "antd";
import Image from "next/image";
import {getStr, isRecord} from "@/utils/functions";
import {toastSuccess} from "@/utils/toast";

const schema = yup.object({
    name: yup.string().required("لطفاً نام و نام خانوادگی را وارد کنید"),
    email: yup
        .string()
        .email("ایمیل معتبر نیست")
        .required("لطفاً ایمیل را وارد کنید"),
    message: yup.string().required("لطفاً پیام خود را بنویسید"),
});

type FormValues = yup.InferType<typeof schema>;

interface ContactUsSectionProps {
    data?: unknown;
}

export default function ContactUsSection({ data }: ContactUsSectionProps) {
    const message = isRecord(data) ? data : {};
    const title = getStr(message, "message_title", "پیام بگذارید");

    const {
        control,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<FormValues>({
        resolver: yupResolver(schema),
        defaultValues: { name: "", email: "", message: "" },
    });

    const onSubmit = async (data: FormValues) => {
        console.log("✓ فرم معتبر:", data);
        toastSuccess("پیام شما با موفقیت ارسال شد");
        reset();
    };

    return (
        <section className="mt-10 mx-auto max-w-7xl px-4 pt-20 pb-16">
            <div
                className="flex flex-col-reverse md:flex-row">
                <div className="w-full md:w-1/2">
                    <h2 className="mb-6 text-right font-modam text-xl font-bold md:text-2xl">
                        {title}
                    </h2>

                    <Form
                        layout="vertical"
                        onFinish={handleSubmit(onSubmit)}
                        className="text-right"
                    >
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
                                    <Input
                                        {...field}
                                        placeholder="دلآرام منکری"
                                        size="large"
                                    />
                                )}
                            />
                        </Form.Item>

                        <Form.Item
                            label="ایمیل"
                            validateStatus={errors.email ? "error" : ""}
                            help={errors.email?.message}
                        >
                            <Controller
                                name="email"
                                control={control}
                                render={({ field }) => (
                                    <Input
                                        {...field}
                                        placeholder="delaram.mango@gmail.com"
                                        size="large"
                                        dir="ltr"
                                    />
                                )}
                            />
                        </Form.Item>

                        <Form.Item
                            label="پیام"
                            validateStatus={errors.message ? "error" : ""}
                            help={errors.message?.message}
                        >
                            <Controller
                                name="message"
                                control={control}
                                render={({ field }) => (
                                    <Input.TextArea
                                        {...field}
                                        rows={5}
                                        placeholder="پیام خود را اینجا بنویسید…"
                                    />
                                )}
                            />
                        </Form.Item>

                        <Form.Item>
                            <Button
                                type="primary"
                                htmlType="submit"
                                loading={isSubmitting}
                                className="w-32"
                            >
                                ارسال
                            </Button>
                        </Form.Item>
                    </Form>
                </div>
                <div className="relative h-120 w-full md:w-1/2 md:order-2">
                    <Image
                        src="/Traveller.png"
                        alt="traveller"
                        fill
                        className="object-contain"
                        priority
                    />
                </div>
            </div>
        </section>
    );
}
