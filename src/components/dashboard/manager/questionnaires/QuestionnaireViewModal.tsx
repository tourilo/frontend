"use client";

import { Modal, Empty, Tag } from "antd";

type QuestionKind =
    | "numeric" | "single_choice" | "multiple_choice"
    | "range"   | "string"        | "date";

type Question = {
    id: string;
    question_title: string;
    question_type: QuestionKind;
    options?: string[];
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
            open={open}
            onCancel={onClose}
            footer={null}
            title={`مشاهدهٔ پرسشنامه: ${title}`}
            centered
            destroyOnClose
        >
            {questions.length === 0 ? (
                <Empty description="سؤالی ثبت نشده است" />
            ) : (
                <div className="space-y-3">
                    {questions.map((q) => (
                        <div key={q.id} className="rounded-lg border p-3">
                            <div className="mb-1 flex items-center justify-between">
                                <div className="font-bold">{q.question_title}</div>
                                <Tag>{q.question_type}</Tag>
                            </div>
                            {q.options && q.options.length > 0 && (
                                <ul className="list-inside list-disc pr-3 text-sm text-gray-600">
                                    {q.options.map((o, i) => <li key={i}>{o}</li>)}
                                </ul>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </Modal>
    );
}
