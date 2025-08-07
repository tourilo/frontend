"use client";

import { useMemo, useState } from "react";
import {
    Input,
    Select,
    Button,
    Card,
    Pagination,
    Tag,
    Empty,
} from "antd";
import {
    PlusOutlined,
    QuestionCircleOutlined,
} from "@ant-design/icons";
import { FiEdit2 } from "react-icons/fi";
import { twMerge } from "tailwind-merge";
import QuestionModal from "@/components/dashboard/manager/questions/QuestionModal";

export type QuestionType =
    | "numeric"
    | "single_choice"
    | "multiple_choice"
    | "range"
    | "string"
    | "date";

interface Question {
    id: number;
    question_title: string;
    question_type: QuestionType;
    options?: string[];
}

const kindLabel: Record<QuestionType, string> = {
    numeric:         "پاسخ عددی",
    single_choice:   "تک گزینه‌ای",
    multiple_choice: "چند گزینه‌ای",
    range:           "پاسخ بازه‌ای",
    string:          "پاسخ متنی",
    date:            "پاسخ تاریخ",
};


const mock: Question[] = [
    {
        id: 1,
        question_title: "برای سفرت چقدر هزینه در نظر داری؟",
        question_type: "single_choice",
        options: ["تا ۵ میلیون", "۵ تا ۱۰ میلیون", "۱۰ تا ۲۰ میلیون", "۲۰ میلیون به بالا"],
    },
    {
        id: 2,
        question_title: "چرا دوست داری بری تایلند؟",
        question_type: "multiple_choice",
        options: ["سواحل", "فرهنگ", "خرید"],
    },
    {
        id: 3,
        question_title: "تاریخ پیشنهادی سفر شما چیست؟",
        question_type: "date",
    },
    {
        id: 4,
        question_title: "چند روز مرخصی در اختیار دارید؟",
        question_type: "numeric",
    },
];


export default function QuestionsPage() {

    const [query, setQuery]   = useState("");
    const [kind, setKind]     = useState<QuestionType | "all">("all");
    const [page, setPage]     = useState(1);
    const pageSize = 4;

    const filtered = useMemo(() => {
        const q = query.trim();
        return mock.filter((item) => {
            const t = item.question_title + (item.options?.join("") ?? "");
            const matchText = !q || t.includes(q);
            const matchKind = kind === "all" || item.question_type === kind;
            return matchText && matchKind;
        });
    }, [query, kind]);

    const [openModalAddQuestionModal, setOpenAddQuestionModal] = useState(false);

    const paged = filtered.slice((page - 1) * pageSize, page * pageSize);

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
                            onClick={() => {setOpenAddQuestionModal(true)}}
                        >
                            ایجاد سوال جدید
                        </Button>
                    </div>
                </div>
                <div className="flex justify-between flex-col gap-4 sm:flex-row">
                    <Input.Search
                        placeholder="جست و جو سوالات"
                        allowClear
                        onSearch={(v) => {
                            setQuery(v);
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
                            ...(
                                [
                                    "single_choice",
                                    "multiple_choice",
                                    "numeric",
                                    "range",
                                    "string",
                                    "date",
                                ] as QuestionType[]
                            ).map((k) => ({ value: k, label: kindLabel[k] })),
                        ]}
                        className="sm:w-56"
                    />
                </div>

                {filtered.length === 0 ? (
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

                        <div
                            className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                        >
                            {paged.map((q, idx) => (
                                <Card
                                    key={q.id}
                                    bodyStyle={{ padding: "1rem" }}
                                    className="rounded-2xl border-gray-200 shadow-sm"
                                    title={
                                        <div className="flex items-center justify-between"><span className="text-main-blue font-bold">{`سوال ${((page - 1) * pageSize + idx + 1).toLocaleString("fa-IR")}`}</span>
                                            <Button
                                                type="text"
                                                size="small"
                                                icon={<FiEdit2 className="!text-main-blue" />}
                                                onClick={() => {/* TODO : edit handler */}}
                                            />
                                        </div>
                                    }>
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
                                    {["numeric", "range", "string", "date"].includes(q.question_type) && (
                                        <Tag>{kindLabel[q.question_type as QuestionType]}</Tag>
                                    )}
                                </Card>
                            ))}
                        </div>

                        {filtered.length > pageSize && (
                            <Pagination
                                current={page}
                                pageSize={pageSize}
                                total={filtered.length}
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
                initialData={null}
            />
        </>
    );
}
