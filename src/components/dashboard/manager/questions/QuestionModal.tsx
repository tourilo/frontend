// src/components/dashboard/manager/questions/QuestionModal.tsx
"use client";

import { useState, useEffect } from "react";
import { Modal, Button, Select, Input, Space, Tooltip, InputNumber } from "antd";
import { PlusOutlined, DeleteFilled } from "@ant-design/icons";
import { useForm, Controller, useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import { QuestionKind } from "@/types/types";
import { useCreateQuestion, useUpdateQuestion } from "@/hooks/questions/useQuestion";
import { toastError, toastSuccess } from "@/utils/toast";

import type { CreateQuestionPayload } from "@/types/types";

/** اسکیما */
const schema = yup.object({
    question_type: yup
        .mixed<QuestionKind>()
        .oneOf(["single_choice", "multiple_choice", "numeric", "range", "string", "date"])
        .required(),
    question_title: yup.string().required("متن سؤال را وارد کنید"),
    options: yup.array().of(yup.string()).default([]),
});
type FormVals = yup.InferType<typeof schema>;

interface Props {
    open: boolean;
    onClose: () => void;
    initialData?:
        | {
        id?: string | number;
        question_title: string;
        question_type: QuestionKind;
        options?: string[];
    }
        | null;
}


export default function QuestionModal({ open, onClose, initialData }: Props) {
    const {
        control,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<FormVals>({
        resolver: yupResolver(schema),
        defaultValues: {
            question_type: initialData?.question_type ?? "single_choice",
            question_title: initialData?.question_title ?? "",
        },
    });

    const createMutation = useCreateQuestion();
    const updateMutation = useUpdateQuestion();

    // گزینه‌ها برای تک/چندگزینه‌ای
    const [options, setOptions] = useState<string[]>(
        initialData?.options?.length ? initialData.options! : ["", ""]
    );

    // ورودی‌های مخصوص بازه‌ای (Likert)
    const [rangeMinLabel, setRangeMinLabel] = useState<string>("");
    const [rangeMaxLabel, setRangeMaxLabel] = useState<string>("");
    const [rangeCount, setRangeCount] = useState<number>(5);

    const qType = useWatch({ control, name: "question_type" });

    useEffect(() => {
        // سوییچ بین انواع سؤال → مدیریت options برای single/multi
        if (!["single_choice", "multiple_choice"].includes(qType as QuestionKind)) {
            setOptions([]);
        } else if (options.length === 0) {
            setOptions(["", ""]);
        }
    }, [qType, options.length]);

    const buildPayload = (vals: FormVals): CreateQuestionPayload | null => {
        const base = {
            question_title: vals.question_title,
            question_type: vals.question_type as QuestionKind,
        };

        if (vals.question_type === "single_choice" || vals.question_type === "multiple_choice") {
            const clean = options.map((x) => x.trim()).filter(Boolean);
            if (clean.length < 2) {
                toastError("حداقل دو گزینه وارد کن.");
                return null;
            }
            return { ...base, options: clean };
        }

        if (vals.question_type === "range") {
            const minL = rangeMinLabel.trim();
            const maxL = rangeMaxLabel.trim();
            const cnt = Number(rangeCount);

            if (!minL || !maxL) {
                toastError("لیبل‌های کمترین و بیشترین را وارد کن.");
                return null;
            }
            if (!Number.isFinite(cnt) || cnt < 2) {
                toastError("تعداد اعداد طیف باید حداقل ۲ باشد.");
                return null;
            }
            return { ...base, options: [minL, maxL, String(cnt)] };
        }

        // numeric / string / date → options لازم نیست
        return base;
    };

    const resetAll = () => {
        reset({
            question_type: initialData?.question_type ?? "single_choice",
            question_title: initialData?.question_title ?? "",
        });
        setOptions(
            initialData?.options?.length &&
            (initialData?.question_type === "single_choice" || initialData?.question_type === "multiple_choice")
                ? initialData.options!
                : ["", ""]
        );
        if (initialData?.question_type === "range" && initialData.options && initialData.options.length >= 3) {
            setRangeMinLabel(initialData.options[0] ?? "");
            setRangeMaxLabel(initialData.options[1] ?? "");
            const cnt = parseInt(String(initialData.options[2] ?? "5"), 10);
            setRangeCount(Number.isFinite(cnt) ? cnt : 5);
        } else {
            setRangeMinLabel("");
            setRangeMaxLabel("");
            setRangeCount(5);
        }
    };

    const onSubmit = async (vals: FormVals) => {
        const payload = buildPayload(vals);
        if (!payload) return;

        try {
            if (initialData?.id) {
                await updateMutation.mutateAsync({ id: String(initialData.id), ...payload });
                toastSuccess("سؤال ویرایش شد");
            } else {
                await createMutation.mutateAsync(payload);
                toastSuccess("سؤال ایجاد شد");
            }
            onClose();
            resetAll();
        } catch {
            toastError("ذخیره با خطا مواجه شد");
        }
    };

    useEffect(() => {
        if (open) {
            resetAll();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open, initialData]);

    return (
        <Modal
            open={open}
            onCancel={onClose}
            footer={null}
            title={initialData ? "ویرایش سؤال" : "ایجاد سؤال جدید"}
            className="question-modal full-modal"
            centered
            destroyOnHidden
        >
            <form className="space-y-6" onSubmit={handleSubmit(onSubmit)} noValidate>
                {/* نوع سؤال */}
                <div>
                    <label className="mb-1 block text-sm font-bold">نوع سؤال</label>
                    <Controller
                        control={control}
                        name="question_type"
                        render={({ field }) => (
                            <Select
                                {...field}
                                disabled={Boolean(initialData?.id)}
                                className="w-full"
                                options={[
                                    { value: "single_choice", label: "تک گزینه‌ای" },
                                    { value: "multiple_choice", label: "چند گزینه‌ای" },
                                    { value: "numeric", label: "پاسخ عددی" },
                                    { value: "range", label: "پاسخ بازه‌ای (طیف)" },
                                    { value: "string", label: "پاسخ متنی" },
                                    { value: "date", label: "پاسخ تاریخ" },
                                ]}
                            />
                        )}
                    />
                </div>

                {/* متن سؤال */}
                <div>
                    <label className="mb-1 block text-sm font-bold">متن سؤال</label>
                    <Controller
                        control={control}
                        name="question_title"
                        render={({ field }) => (
                            <Input.TextArea {...field} rows={3} status={errors.question_title ? "error" : ""} />
                        )}
                    />
                    {errors.question_title && (
                        <p className="text-xs text-red-500 mt-1">{errors.question_title.message}</p>
                    )}
                </div>

                {/* گزینه‌ها برای تک/چندگزینه‌ای */}
                {["single_choice", "multiple_choice"].includes(qType as QuestionKind) && (
                    <div>
                        {options.map((opt, i) => (
                            <Space.Compact key={i} block className="mb-3">
                                <Input
                                    value={opt}
                                    placeholder={`گزینه ${i + 1}`}
                                    onChange={(e) =>
                                        setOptions((arr) => arr.map((v, idx) => (idx === i ? e.target.value : v)))
                                    }
                                />
                                <Tooltip title="حذف">
                                    <Button
                                        danger
                                        icon={<DeleteFilled />}
                                        onClick={() => setOptions((arr) => arr.filter((_, idx) => idx !== i))}
                                    />
                                </Tooltip>
                            </Space.Compact>
                        ))}

                        <Button type="dashed" icon={<PlusOutlined />} block onClick={() => setOptions((arr) => [...arr, ""])}>
                            افزودن گزینه
                        </Button>
                    </div>
                )}

                {/* ورودی‌های بازه‌ای (Likert) */}
                {qType === "range" && (
                    <div className="space-y-3">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <div>
                                <label className="mb-1 block text-sm font-bold">لیبل کمترین</label>
                                <Input
                                    value={rangeMinLabel}
                                    onChange={(e) => setRangeMinLabel(e.target.value)}
                                    placeholder="مثلاً: اصلاً محتمل نیست"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-sm font-bold">لیبل بیشترین</label>
                                <Input
                                    value={rangeMaxLabel}
                                    onChange={(e) => setRangeMaxLabel(e.target.value)}
                                    placeholder="مثلاً: کاملاً محتمل است"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-sm font-bold">تعداد اعداد طیف</label>
                                <InputNumber
                                    className="w-full"
                                    min={2}
                                    max={11}
                                    value={rangeCount}
                                    onChange={(v) => setRangeCount(typeof v === "number" ? v : 5)}
                                />
                            </div>
                        </div>
                        <p className="text-xs text-gray-500">
                            مثال: طیف ۱ تا ۵ با لیبل «اصلاً محتمل نیست» تا «کاملاً محتمل است».
                        </p>
                    </div>
                )}

                <div className="flex gap-4">
                    <Button onClick={onClose} block disabled={isSubmitting}>
                        انصراف
                    </Button>
                    <Button loading={isSubmitting} htmlType="submit" type="primary" block disabled={isSubmitting}>
                        ذخیره
                    </Button>
                </div>
            </form>
        </Modal>
    );
}
