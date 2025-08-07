"use client";
import { useState, useEffect } from "react";
import {
    Modal, Button, Select, Input, Space, Tooltip, Spin, message,
} from "antd";
import { PlusOutlined, DeleteFilled } from "@ant-design/icons";
import { useForm, Controller, useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { QuestionKind } from "@/types/types";

/* ─────────── اسکیما Yup ─────────── */
const schema = yup.object({
    question_type: yup
        .mixed<QuestionKind>()
        .oneOf(["single_choice","multiple_choice","numeric","range","string","date"])
        .required(),
    question_title: yup.string().required("متن سؤال را وارد کنید"),
    options: yup.array().of(yup.string()).default([]),
});
type FormVals = yup.InferType<typeof schema>;

interface Props {
    open: boolean;
    onClose: () => void;
    initialData?: {
        id: number;
        question_title: string;
        question_type: QuestionKind;
        options?: string[];
    } | null;
}

export default function QuestionModal({ open, onClose, initialData }: Props) {

    const {
        control, handleSubmit, reset,
        formState: { errors, isSubmitting },
    } = useForm<FormVals>({
        resolver: yupResolver(schema),
        defaultValues: {
            question_type: initialData?.question_type ?? "single_choice",
            question_title: initialData?.question_title ?? "",
        },
    });


    const [options, setOptions] = useState<string[]>(
        initialData?.options?.length ? initialData.options : ["", ""],
    );


    const qType = useWatch({ control, name: "question_type" });
    useEffect(() => {
        if (!["single_choice","multiple_choice"].includes(qType)) {
            setOptions([]);
        } else if (options.length === 0) {
            setOptions(["", ""]);
        }
    }, [qType,options.length]);

    const onSubmit = async (vals: FormVals) => {
        try {
            const payload = { ...vals, options };
            console.table(payload);  // TODO: call API
            message.success("ذخیره شد");
            onClose();
            reset(); setOptions(["", ""]);
        } catch { message.error("خطا در ذخیره"); }
    };

    useEffect(() => {
        if (open) {
            reset({
                question_type: initialData?.question_type ?? "single_choice",
                question_title: initialData?.question_title ?? "",
            });
            setOptions(
                initialData?.options?.length ? initialData.options : ["", ""],
            );
        }
    }, [open, initialData,reset]);


    return (
        <Modal
            open={open}
            onCancel={onClose}
            footer={null}
            title={initialData ? "ویرایش سؤال" : "ایجاد سؤال جدید"}
            className="question-modal"
            centered
            destroyOnClose
        >
            <form className="space-y-6" onSubmit={handleSubmit(onSubmit)} noValidate>

                <div>
                    <label className="mb-1 block text-sm font-bold">نوع سؤال</label>
                    <Controller
                        control={control}
                        name="question_type"
                        render={({ field }) => (
                            <Select
                                {...field}
                                className="w-full"
                                options={[
                                    { value: "single_choice",   label: "تک گزینه‌ای" },
                                    { value: "multiple_choice", label: "چند گزینه‌ای" },
                                    { value: "numeric",         label: "پاسخ عددی" },
                                    { value: "range",           label: "پاسخ بازه‌ای" },
                                    { value: "string",          label: "پاسخ متنی" },
                                    { value: "date",            label: "پاسخ تاریخ" },
                                ]}
                            />
                        )}
                    />
                </div>


                <div>
                    <label className="mb-1 block text-sm font-bold">متن سؤال</label>
                    <Controller
                        control={control}
                        name="question_title"
                        render={({ field }) => (
                            <Input.TextArea {...field} rows={3}
                                            status={errors.question_title ? "error" : ""} />
                        )}
                    />
                    {errors.question_title && (
                        <p className="text-xs text-red-500 mt-1">
                            {errors.question_title.message}
                        </p>
                    )}
                </div>


                {["single_choice","multiple_choice"].includes(qType) && (
                    <div>
                        {options.map((opt, i) => (
                            <Space.Compact key={i} block className="mb-3">
                                <Input
                                    value={opt}
                                    placeholder={`گزینه ${i + 1}`}
                                    onChange={(e) =>
                                        setOptions((arr) =>
                                            arr.map((v, idx) => (idx === i ? e.target.value : v)),
                                        )
                                    }
                                />
                                <Tooltip title="حذف">
                                    <Button
                                        danger icon={<DeleteFilled />}
                                        onClick={() =>
                                            setOptions((arr) => arr.filter((_, idx) => idx !== i))
                                        }
                                    />
                                </Tooltip>
                            </Space.Compact>
                        ))}

                        <Button
                            type="dashed"
                            icon={<PlusOutlined />}
                            block
                            onClick={() => setOptions((arr) => [...arr, ""])}
                        >
                            افزودن گزینه
                        </Button>
                    </div>
                )}


                <div className="flex gap-4">
                    <Button onClick={onClose} block disabled={isSubmitting}>انصراف</Button>
                    <Button htmlType="submit" type="primary" block disabled={isSubmitting}>
                        {isSubmitting ? <Spin /> : "ذخیره"}
                    </Button>
                </div>
            </form>
        </Modal>
    );
}
