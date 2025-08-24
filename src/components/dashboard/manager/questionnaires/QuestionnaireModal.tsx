// src/components/dashboard/manager/questionnaires/QuestionnaireModal.tsx
"use client";

import { useEffect, useState } from "react";
import { Modal, Input, Checkbox, Pagination, Spin, Empty, Tag, Button } from "antd";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import { useCreateExam, useUpdateExam } from "@/hooks/examination/useExamination";
import { useQuestions } from "@/hooks/questions/useQuestion";
import { toastError, toastSuccess } from "@/utils/toast";
import {Question} from "@/types/types";

type QuestionKind = "numeric" | "single_choice" | "multiple_choice" | "range" | "string" | "date";


const schema = yup.object({
    title: yup.string().required("عنوان الزامی است"),
});
type FormVals = yup.InferType<typeof schema>;

const KIND_FA: Record<QuestionKind, string> = {
    numeric: "پاسخ عددی",
    single_choice: "تک گزینه‌ای",
    multiple_choice: "چند گزینه‌ای",
    range: "پاسخ بازه‌ای",
    string: "پاسخ متنی",
    date: "پاسخ تاریخ",
};

export default function QuestionnaireModal({
                                               open,
                                               onClose,
                                               initial,
                                               onSubmit,
                                           }: {
    open: boolean;
    onClose: () => void;
    initial?: { id?: string; title?: string; question_ids?: string[] } | null;
    onSubmit: () => Promise<void> | void;
}) {
    const {
        control,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<FormVals>({
        resolver: yupResolver(schema),
        defaultValues: { title: initial?.title ?? "" },
    });

    const [qQuery, setQQuery] = useState("");
    const [qPage, setQPage] = useState(1);
    const qPageSize = 5;

    const { data: qData, isLoading: qLoading, refetch: refetchQuestions } = useQuestions({
        question_title: qQuery || undefined,
        page: qPage,
        page_size: qPageSize,
    });

    const allQuestions: Question[] = qData?.content ?? [];
    const qTotal = qData?.pageable?.total_items ?? 0;

    const [selectedIds, setSelectedIds] = useState<string[]>(initial?.question_ids ?? []);

    // Mutations
    const createMut = useCreateExam();
    const updateMut = useUpdateExam(initial?.id ? String(initial.id) : "");

    const submit = async (vals: FormVals) => {
        const payload = { title: vals.title, question_ids: selectedIds };

        try {
            if (initial?.id) {
                await updateMut.mutateAsync(payload);
                toastSuccess("پرسشنامه ویرایش شد");
            } else {
                await createMut.mutateAsync(payload);
                toastSuccess("پرسشنامه ایجاد شد");
            }
            await onSubmit?.();
            onClose();
        } catch {
            toastError("ذخیره با خطا مواجه شد");
        }
    };

    useEffect(() => {
        if (open) {
            reset({ title: initial?.title ?? "" });
            setSelectedIds(initial?.question_ids ?? []);
            setQQuery("");
            setQPage(1);
            refetchQuestions();
        }
    }, [open, initial, reset, refetchQuestions]);

    // ── رندر لیست سؤالات (بدون useMemo)
    const renderListSection = () => {
        if (qLoading) {
            return (
                <div className="py-6 text-center">
                    <Spin />
                </div>
            );
        }
        if (allQuestions.length === 0) {
            return <Empty description="سؤالی یافت نشد" />;
        }
        return (
            <>
                <div className="max-h-64 overflow-auto pr-1">
                    {allQuestions.map((q) => {
                        const order = selectedIds.indexOf(q.id);
                        const checked = order > -1;

                        const toggle = (checkedNow: boolean) => {
                            setSelectedIds((prev) => (checkedNow ? [...prev, q.id] : prev.filter((id) => id !== q.id)));
                        };

                        return (
                            <label key={q.id} className="flex cursor-pointer items-center justify-between rounded-lg px-2 py-2 hover:bg-gray-50">
                <span className="flex items-center gap-2 text-sm">
                  <span>{q.question_title}</span>
                  <Tag color="blue" bordered={false}>
                    {KIND_FA[q.question_type]}
                  </Tag>
                </span>

                                <div className="flex items-center gap-3">
                                    {checked && (
                                        <span className="grid h-6 w-6 place-items-center rounded-full bg-main-blue text-xs text-white">
                      {(order + 1).toLocaleString("fa-IR")}
                    </span>
                                    )}
                                    <Checkbox checked={checked} onChange={(e) => toggle(e.target.checked)} />
                                </div>
                            </label>
                        );
                    })}
                </div>

                {qTotal > qPageSize && (
                    <div className="mt-3 flex justify-center">
                        <Pagination size="small" current={qPage} pageSize={qPageSize} total={qTotal} onChange={(p) => setQPage(p)} />
                    </div>
                )}
            </>
        );
    };

    // ── منتخب‌ها برای نمایش (بدون useMemo)
    const selectedForRender = selectedIds.map((id) => {
        const q = allQuestions.find((x) => x.id === id);
        return {
            id,
            title: q?.question_title,
            type: q?.question_type,
        };
    });

    return (
        <Modal
            open={open}
            onCancel={onClose}
            title={initial?.id ? "ویرایش پرسشنامه" : "ایجاد پرسشنامه"}
            okText={initial?.id ? "ذخیره" : "ایجاد"}
            cancelText="انصراف"
            confirmLoading={isSubmitting || createMut.isPending || updateMut.isPending}
            onOk={handleSubmit(submit)}
            className="questionnaire-modal full-modal"
            centered
            destroyOnHidden
        >
            <div className="space-y-5">
                {/* عنوان */}
                <div>
                    <label className="mb-1 block text-sm font-bold">عنوان پرسشنامه</label>
                    <Controller control={control} name="title" render={({ field }) => <Input {...field} status={errors.title ? "error" : ""} />} />
                    {errors.title && <p className="mt-1 text-xs text-red-500">{errors.title.message}</p>}
                </div>

                {/* لیست سؤالات */}
                <div className="rounded-xl border p-3">
                    <div className="mb-3 flex items-center justify-between gap-2">
                        <div className="text-sm font-bold">انتخاب سؤالات</div>

                        {/* جست‌وجو حین تایپ */}
                        <Input
                            placeholder="جست‌وجوی سؤال…"
                            allowClear
                            value={qQuery}
                            onChange={(e) => {
                                setQQuery(e.target.value);
                                setQPage(1);
                            }}
                            className="max-w-xs"
                        />
                    </div>

                    {renderListSection()}
                </div>

                {/* منتخب‌ها */}
                <div className="rounded-xl border p-3">
                    <div className="mb-2 flex items-center justify-between">
                        <div className="text-sm font-bold">سؤالات منتخب ({selectedIds.length.toLocaleString("fa-IR")})</div>
                        {selectedIds.length > 0 && (
                            <Button size="small" danger ghost onClick={() => setSelectedIds([])}>
                                حذف همه
                            </Button>
                        )}
                    </div>

                    {selectedIds.length === 0 ? (
                        <div className="text-xs text-gray-500">هنوز سؤالی انتخاب نشده است.</div>
                    ) : (
                        <div className="flex flex-wrap gap-2">
                            {selectedForRender.map((s, idx) => (
                                <Tag
                                    key={s.id}
                                    closable
                                    onClose={(e) => {
                                        e.preventDefault();
                                        setSelectedIds((prev) => prev.filter((x) => x !== s.id));
                                    }}
                                    className="!m-0"
                                >
                  <span className="ml-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-main-blue text-[10px] font-bold text-white">
                    {(idx + 1).toLocaleString("fa-IR")}
                  </span>
                                    <span className="font-bold">{s.title ?? "سؤال انتخاب‌شده"}</span>
                                    {s.type && <span className="mr-2 text-gray-500">({KIND_FA[s.type]})</span>}
                                </Tag>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </Modal>
    );
}
