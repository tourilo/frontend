"use client";

import { useState } from "react";
import {
    Input, Select, Button, Card, Pagination, Tag, Empty, Skeleton
} from "antd";
import {
    DeleteOutlined, PlusOutlined, QuestionCircleOutlined, SearchOutlined,
} from "@ant-design/icons";
import { FiEdit2 } from "react-icons/fi";
import { twMerge } from "tailwind-merge";
import QuestionModal from "@/components/dashboard/manager/questions/QuestionModal";
import ConfirmModal from "@/components/common/ConfirmModal";
import {useDeleteQuestion, useQuestions} from "@/hooks/questions/useQuestion";
import {toastSuccess} from "@/utils/toast";


export type QuestionType =
    | "numeric"
    | "single_choice"
    | "multiple_choice"
    | "range"
    | "string"
    | "date";

interface Question {
    id: string; // ← از سرور معمولاً UUID می‌آید؛ اگر عددی است به number برگردانید
    question_title: string;
    question_type: QuestionType;
    options?: string[];
}

const kindLabel: Record<QuestionType, string> = {
    numeric: "پاسخ عددی",
    single_choice: "تک گزینه‌ای",
    multiple_choice: "چند گزینه‌ای",
    range: "پاسخ بازه‌ای",
    string: "پاسخ متنی",
    date: "پاسخ تاریخ",
};


export default function QuestionsPage() {
    const [query, setQuery] = useState("");
    const [kind, setKind] = useState<QuestionType | "all">("all");
    const [page, setPage] = useState(1);
    const pageSize = 9;

    const { data, isLoading, refetch } = useQuestions({
        question_title: query || undefined,
        question_type: kind === "all" ? undefined : kind,
        page,
        page_size: pageSize,
    });

    const items: Question[] = data?.content ?? [];
    const total = data?.pageable?.total_items ?? 0;

    const [openModalAddQuestionModal, setOpenAddQuestionModal] = useState(false);
    const [editData, setEditData] = useState<Question | null>(null);

    const [openConfirm, setOpenConfirm] = useState(false);
    const [selectedId, setSelectedId] = useState<string | null>(null);

    const delMutation = useDeleteQuestion();

    return (
        <>
            <section className="space-y-6">
                <div className="w-full flex justify-between flex-row ">
                    <h1 className="text-lg font-bold">سؤالات</h1>
                    <div>
                        <Button
                            type="primary"
                            icon={<PlusOutlined />}
                            className="sm:ml-auto"
                            onClick={() => {
                                setEditData(null);
                                setOpenAddQuestionModal(true);
                            }}
                        >
                            ایجاد سوال جدید
                        </Button>
                    </div>
                </div>

                <div className="flex justify-between flex-col gap-4 sm:flex-row">
                    <Input
                        placeholder="جست‌وجوی سؤال…"
                        prefix={<SearchOutlined className="text-gray-400" />}
                        allowClear
                        onChange={(e) => {
                            setQuery(e.target.value);
                            setPage(1);
                        }}
                        className="sm:max-w-sm"
                    />

                    <Select
                        value={kind}
                        onChange={(v) => {
                            setKind(v as QuestionType | "all");
                            setPage(1);
                        }}
                        options={[
                            { value: "all", label: "تمام سوالات" },
                            ...(["single_choice","multiple_choice","numeric","range","string","date"] as QuestionType[])
                                .map((k) => ({ value: k, label: kindLabel[k] })),
                        ]}
                        className="sm:w-56"
                    />
                </div>

                {isLoading ? (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {Array.from({ length: 6 }).map((_, i) => (
                            <Card key={i} className="rounded-2xl border-gray-200 shadow-sm" bodyStyle={{ padding: 16 }}>
                                <Skeleton active />
                            </Card>
                        ))}
                    </div>)
                    : (!items || items.length === 0)? (
                    <Empty
                        description={
                            <div className="space-y-2">
                                <QuestionCircleOutlined className="text-4xl text-gray-400" />
                                <div className="font-bold">هیچ سوالی وجود ندارد</div>
                            </div>
                        }
                    />
                ) : (
                    <>
                        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                            {items.map((q, idx) => (
                                <Card
                                    key={q.id}
                                    bodyStyle={{ padding: "1rem" }}
                                    className="rounded-2xl border-gray-200 shadow-sm"
                                    title={
                                        <div className="flex items-center justify-between">
                      <span className="text-main-blue font-bold">
                        {`سوال ${((page - 1) * pageSize + idx + 1).toLocaleString("fa-IR")}`}
                      </span>
                                            <div className="flex items-center gap-2">
                                                <Button
                                                    type="text"
                                                    size="small"
                                                    icon={<FiEdit2 className="!text-main-blue" />}
                                                    onClick={() => {
                                                        setEditData(q);
                                                        setOpenAddQuestionModal(true);
                                                    }}
                                                />
                                                <Button
                                                    type="text"
                                                    size="small"
                                                    danger
                                                    icon={<DeleteOutlined />}
                                                    onClick={() => {
                                                        setSelectedId(q.id);
                                                        setOpenConfirm(true);
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    }
                                >
                                    <div className="mb-2 text-sm font-bold">{kindLabel[q.question_type]}</div>
                                    <p className="mb-4 text-gray-700">{q.question_title}</p>

                                    {["single_choice", "multiple_choice"].includes(q.question_type) && q.options && (
                                        <div className="space-y-2 text-sm">
                                            {q.options.map((opt, i) => (
                                                <div
                                                    key={i}
                                                    className={twMerge(
                                                        "rounded-lg border px-3 py-1",
                                                        q.question_type === "single_choice"
                                                            ? "border-gray-300"
                                                            : "border-dashed border-gray-300"
                                                    )}
                                                >
                                                    {opt}
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {q.question_type === "range" ? (
                                        <div className="flex flex-wrap items-center gap-2">
                                            <Tag> {kindLabel[q.question_type]} </Tag>
                                            <Tag color="default">کمترین: {q.options?.[0] ?? "-"}</Tag>
                                            <Tag color="default">بیشترین: {q.options?.[1] ?? "-"}</Tag>
                                            <Tag color="default">تعداد: {q.options?.[2] ?? "-"}</Tag>
                                        </div>
                                    ) : (["numeric", "string", "date"].includes(q.question_type) && (
                                        <Tag>{kindLabel[q.question_type as QuestionType]}</Tag>
                                    ))}
                                </Card>
                            ))}
                        </div>

                        {total > pageSize && (
                            <Pagination
                                current={page}
                                pageSize={pageSize}
                                total={total}
                                onChange={(p) => setPage(p)}
                                className="text-center pt-6"
                            />
                        )}
                    </>
                )}
            </section>

            <QuestionModal
                open={openModalAddQuestionModal}
                onClose={() => setOpenAddQuestionModal(false)}
                initialData={
                    editData
                        ? {
                            id: editData.id as unknown as number,
                            question_title: editData.question_title,
                            question_type: editData.question_type as QuestionType,
                            options: editData.options,
                        }
                        : null
                }
            />

            <ConfirmModal
                open={openConfirm}
                onClose={() => setOpenConfirm(false)}
                title="حذف سوال"
                content={"آیا از حذف این سوال مطمئن هستید؟"}
                onOk={async () => {
                    if (!selectedId) return;
                    try {
                        await delMutation.mutateAsync(selectedId);
                        toastSuccess("سؤال حذف شد");
                        setOpenConfirm(false);
                        refetch();
                    } catch {
                    }
                }}
            />
        </>
    );
}
