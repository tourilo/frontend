"use client";

import { useEffect, useMemo, useState } from "react";
import { Modal, Input, Checkbox, Pagination } from "antd";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

type QuestionKind =
    | "numeric" | "single_choice" | "multiple_choice"
    | "range"   | "string"        | "date";

type BackendQuestion = {
    created_at: string;
    id: string; // uuid
    options?: string[];
    question_title: string;
    question_type: QuestionKind;
    updated_at: string | null;
};

// type Pageable<T> = {
//     content: T[];
//     pageable: {
//         has_next: boolean;
//         has_prev: boolean;
//         page: number;
//         page_size: number;
//         total_items: number;
//         total_pages: number;
//     };
// };

const schema = yup.object({
    title: yup.string().required("عنوان الزامی است"),
});

type FormVals = yup.InferType<typeof schema>;

export default function QuestionnaireModal({
                                               open,
                                               onClose,
                                               initial,        // برای ویرایش
                                               onSubmit,       // (payload: { title: string; question_ids: string[] }) => void
                                           }: {
    open: boolean;
    onClose: () => void;
    initial?: { id?: string; title?: string; question_ids?: string[] } | null;
    onSubmit: (p: { id?: string; title: string; question_ids: string[] }) => Promise<void> | void;
}) {
    const {
        control, handleSubmit, reset, formState: { errors, isSubmitting },
    } = useForm<FormVals>({
        resolver: yupResolver(schema),
        defaultValues: { title: initial?.title ?? "" },
    });

    const ALL_QUESTIONS: BackendQuestion[] = useMemo(
        () => [
            {
                created_at: "2025-08-05T18:51:52.275466+04:30",
                id: "0febfc6e-b437-41aa-a0cf-a5cd4869808e",
                options: ["1","2","3"],
                question_title: "چرا دوست داری بری تایلند؟",
                question_type: "multiple_choice",
                updated_at: null,
            },
            {
                created_at: "2025-08-01T10:11:12.000000+04:30",
                id: "26b5e854-95f3-4508-b5b1-4d69c711051a",
                question_title: "چند روز مرخصی داری؟",
                question_type: "numeric",
                updated_at: null,
            },
            {
                created_at: "2025-08-02T11:11:12.000000+04:30",
                id: "007513ed-be83-468a-8ee4-0624631e3f3f",
                question_title: "تاریخ پیشنهادی سفرت چیه؟",
                question_type: "date",
                updated_at: null,
            },
        ],
        []
    );


    const [qQuery, setQQuery] = useState("");
    const [qPage, setQPage]   = useState(1);
    const qPageSize = 5;

    const [selectedIds, setSelectedIds] = useState<string[]>(
        initial?.question_ids ?? []
    );

    const filtered = useMemo(() => {
        const q = qQuery.trim();
        return q
            ? ALL_QUESTIONS.filter((it) => it.question_title.includes(q))
            : ALL_QUESTIONS;
    }, [ALL_QUESTIONS, qQuery]);

    const total = filtered.length;
    const pageItems = filtered.slice((qPage - 1) * qPageSize, qPage * qPageSize);

    const submit = async (vals: FormVals) => {
        await onSubmit({
            id: initial?.id,
            title: vals.title,
            question_ids: selectedIds,
        });
        onClose();
    };

    useEffect(() => {
        if (open) {
            reset({ title: initial?.title ?? "" });
            setSelectedIds(initial?.question_ids ?? []);
            setQQuery("");
            setQPage(1);
        }
    }, [open, initial, reset]);

    return (
        <Modal
            open={open}
            onCancel={onClose}
            title={initial?.id ? "ویرایش پرسشنامه" : "ایجاد پرسشنامه"}
            okText={initial?.id ? "ذخیره" : "ایجاد"}
            cancelText="انصراف"
            confirmLoading={isSubmitting}
            onOk={handleSubmit(submit)}
            className="questionnaire-modal"
            centered
            destroyOnHidden
        >
            <div className="space-y-5">
                {/* عنوان */}
                <div>
                    <label className="mb-1 block text-sm font-bold">عنوان پرسشنامه</label>
                    <Controller
                        control={control}
                        name="title"
                        render={({ field }) => (
                            <Input {...field} status={errors.title ? "error" : ""} />
                        )}
                    />
                    {errors.title && (
                        <p className="mt-1 text-xs text-red-500">{errors.title.message}</p>
                    )}
                </div>

                {/* لیست سؤالات */}
                <div className="rounded-xl border p-3">
                    <div className="mb-3 flex items-center justify-between gap-2">
                        <div className="text-sm font-bold">انتخاب سؤالات</div>
                        <Input.Search
                            placeholder="جست‌وجوی سؤال..."
                            onSearch={(v) => { setQQuery(v); setQPage(1); }}
                            allowClear
                            className="max-w-xs"
                        />
                    </div>

                    <div className="max-h-64 overflow-auto pr-1">
                        {pageItems.map((q) => (
                            <label
                                key={q.id}
                                className="flex cursor-pointer items-center justify-between rounded-lg px-2 py-2 hover:bg-gray-50"
                            >
                                <span className="text-sm">{q.question_title}</span>
                                <Checkbox
                                    checked={selectedIds.includes(q.id)}
                                    onChange={(e) => {
                                        const checked = e.target.checked;
                                        setSelectedIds((prev) =>
                                            checked ? [...prev, q.id] : prev.filter((id) => id !== q.id)
                                        );
                                    }}
                                />
                            </label>
                        ))}
                    </div>

                    {total > qPageSize && (
                        <div className="mt-3 flex justify-center">
                            <Pagination
                                size="small"
                                current={qPage}
                                pageSize={qPageSize}
                                total={total}
                                onChange={(p) => setQPage(p)}
                            />
                        </div>
                    )}
                </div>
            </div>
        </Modal>
    );
}
