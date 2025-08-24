"use client";

import { Modal, Empty, Tag } from "antd";
import { Question } from "@/types/types";

const KIND_LABEL: Record<Question["question_type"], string> = {
    numeric:         "پاسخ عددی",
    single_choice:   "تک گزینه‌ای",
    multiple_choice: "چند گزینه‌ای",
    range:           "پاسخ بازه‌ای",
    string:          "پاسخ متنی",
    date:            "پاسخ تاریخ",
};

export default function QuestionnaireViewModal({
                                                   open,
                                                   onClose,
                                                   title,
                                                   questions,
                                               }: {
    open: boolean;
    onClose: () => void;
    title: string;
    questions: Question[];
}) {
    return (
        <Modal
            className="full-modal"
            open={open}
            onCancel={onClose}
            footer={null}
            title={`مشاهدهٔ پرسشنامه: ${title}`}
            centered
            destroyOnHidden
        >
            {questions.length === 0 ? (
                <Empty description="سؤالی ثبت نشده است" />
            ) : (
                <div className="space-y-3">
                    {questions.map((q) => (
                        <div key={q.id} className="rounded-lg border p-3">
                            <div className="mb-1 flex items-center justify-between">
                                <div className="font-bold">{q.question_title}</div>
                                <Tag className="!bg-main-blue !text-white">{KIND_LABEL[q.question_type]}</Tag>
                            </div>

                            {q.options && q.options.length > 0 && (
                                <ul className="list-inside list-disc pr-3 text-sm text-gray-600">
                                    {q.options.map((o, i) => (
                                        <li key={i}>{o}</li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </Modal>
    );
}
