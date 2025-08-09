"use client";

import { useMemo, useState } from "react";
import {
    Input, Card, Pagination, Tag, Empty, Dropdown, Button, message,
} from "antd";
import {
    EllipsisOutlined, EyeOutlined,
    EditOutlined, DeleteOutlined, CheckCircleOutlined,
    SearchOutlined, PlusOutlined,
} from "@ant-design/icons";
import QuestionnaireModal from "@/components/dashboard/manager/questionnaires/QuestionnaireModal";
import QuestionnaireViewModal from "@/components/dashboard/manager/questionnaires/QuestionnaireViewModal";
import ConfirmModal from "@/components/common/ConfirmModal";

/* ------- انواع ------- */
type QuestionKind =
    | "numeric" | "single_choice" | "multiple_choice"
    | "range"   | "string"        | "date";

type Question = {
    id: string;
    question_title: string;
    question_type: QuestionKind;
    options?: string[];
};

type Questionnaire = {
    id: string;
    title: string;
    is_default?: boolean;
    questions: Question[];  // برای نمایشِ View
};

/* ------- دادهٔ فیکِ اولیه ------- */
const MOCK: Questionnaire[] = [
    {
        id: "9ed933cd-7788-46ef-ae30-2ce28cf18073",
        title: "Python Basics Exam",
        is_default: false,
        questions: [],
    },
    {
        id: "31e75f40-6ecf-4033-a5db-ebaaa64d9e28",
        title: "heloo",
        is_default: true,
        questions: [
            {
                id: "0febfc6e-b437-41aa-a0cf-a5cd4869808e",
                question_title: "چرا دوست داری بری تایلند؟",
                question_type: "multiple_choice",
                options: ["1", "2", "3"],
            },
        ],
    },
];


export default function QuestionnairesPage() {
    const [query, setQuery] = useState("");
    const [page, setPage]   = useState(1);
    const pageSize = 6;

    const [items, setItems] = useState<Questionnaire[]>(MOCK);

    const filtered = useMemo(() => {
        const q = query.trim();
        return q
            ? items.filter((x) => x.title.includes(q))
            : items;
    }, [items, query]);

    const paged = filtered.slice((page - 1) * pageSize, page * pageSize);

    const [openConfirm, setOpenConfirm] = useState(false);
    const [confirmAction, setConfirmAction] = useState<"delete" | "setDefault" | null>(null);
    const [selectedId, setSelectedId] = useState<string | null>(null);

    const [openEditor, setOpenEditor] = useState(false);
    const [editInitial, setEditInitial] =
        useState<{ id?: string; title?: string; question_ids?: string[] } | null>(null);

    const [openViewer, setOpenViewer] = useState(false);
    const [viewData, setViewData] = useState<{ title: string; questions: Question[] }>({
        title: "", questions: [],
    });

    const handleDelete = (id: string) => {
        setConfirmAction("delete");
        setSelectedId(id);
        setOpenConfirm(true);
    };

    const handleSetDefault = (id: string) => {
        setConfirmAction("setDefault");
        setSelectedId(id);
        setOpenConfirm(true);
    };

    const onConfirmOk = () => {
        if (!selectedId || !confirmAction) return;
        if (confirmAction === "delete") {
            setItems((prev) => prev.filter((x) => x.id !== selectedId));
            message.success("حذف شد");
        } else if (confirmAction === "setDefault") {
            setItems((prev) =>
                prev.map((x) => ({ ...x, is_default: x.id === selectedId }))
            );
            message.success("به عنوان پیش‌فرض انتخاب شد");
        }
        setOpenConfirm(false);
    };

    const openEdit = (q: Questionnaire) => {
        setEditInitial({
            id: q.id,
            title: q.title,
            question_ids: q.questions.map((qq) => qq.id),
        });
        setOpenEditor(true);
    };

    const openCreate = () => {
        setEditInitial(null);
        setOpenEditor(true);
    };

    const openView = (q: Questionnaire) => {
        setViewData({ title: q.title, questions: q.questions });
        setOpenViewer(true);
    };

    const handleSubmitEditor = async (payload: { id?: string; title: string; question_ids: string[] }) => {
        if (payload.id) {
            // edit
            setItems((prev) =>
                prev.map((x) =>
                    x.id === payload.id
                        ? { ...x, title: payload.title, questions: x.questions /* این‌جا می‌توانید با payload.question_ids هم آپدیت کنید */ }
                        : x
                )
            );
            message.success("پرسشنامه ویرایش شد");
        } else {
            // create
            const newOne: Questionnaire = {
                id: crypto.randomUUID(),
                title: payload.title,
                is_default: false,
                questions: [], // در عمل از question_ids می‌سازید
            };
            setItems((prev) => [newOne, ...prev]);
            message.success("پرسشنامه ایجاد شد");
        }
    };

    return (
        <>
            <section className="space-y-6">
                {/* هدر + دکمه ایجاد */}
                <div className="flex items-center justify-between">
                    <h1 className="text-lg font-bold">پرسشنامه‌ها</h1>
                    <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>
                        ایجاد پرسشنامه
                    </Button>
                </div>

                {/* فقط جست‌وجوی پرسشنامه */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <Input
                        placeholder="جست‌وجوی پرسشنامه…"
                        prefix={<SearchOutlined className="text-gray-400" />}
                        allowClear
                        onChange={(e) => { setQuery(e.target.value); setPage(1); }}
                        className="sm:max-w-sm"
                    />
                </div>

                {/* لیست کارت‌ها */}
                {filtered.length === 0 ? (
                    <Empty description="چیزی یافت نشد" />
                ) : (
                    <>
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {paged.map((q) => (
                                <Card
                                    key={q.id}
                                    bodyStyle={{ padding: "1rem" }}
                                    className="rounded-2xl border-gray-200 shadow-sm"
                                    title={
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <span className="font-bold">{q.title}</span>
                                                {q.is_default && <Tag color="blue">پیش‌فرض</Tag>}
                                            </div>

                                            {/* منوی سه‌نقطه */}
                                            <Dropdown
                                                trigger={["click"]}
                                                menu={{
                                                    items: [
                                                        { key: "view",  label: "مشاهده",                 icon: <EyeOutlined /> },
                                                        { key: "edit",  label: "ویرایش",                  icon: <EditOutlined /> },
                                                        { key: "default", label: "انتخاب به عنوان پیش‌فرض", icon: <CheckCircleOutlined /> },
                                                        { type: "divider" as const },
                                                        { key: "delete", label: <span className="text-red-600">حذف</span>, icon: <DeleteOutlined className="text-red-600" /> },
                                                    ],
                                                    onClick: ({ key }) => {
                                                        if (key === "view")   openView(q);
                                                        if (key === "edit")   openEdit(q);
                                                        if (key === "delete") handleDelete(q.id);
                                                        if (key === "default") handleSetDefault(q.id);
                                                    },
                                                }}
                                                placement="bottomLeft"
                                            >
                                                <Button type="text" icon={<EllipsisOutlined />} />
                                            </Dropdown>
                                        </div>
                                    }
                                >
                                    <div className="text-sm text-gray-600">
                                        {q.questions.length === 0
                                            ? "بدون سؤال"
                                            : `${q.questions.length.toLocaleString("fa-IR")} سؤال`}
                                    </div>
                                </Card>
                            ))}
                        </div>

                        {filtered.length > pageSize && (
                            <Pagination
                                className="pt-6 text-center"
                                current={page}
                                pageSize={pageSize}
                                total={filtered.length}
                                onChange={(p) => setPage(p)}
                            />
                        )}
                    </>
                )}
            </section>

            <QuestionnaireModal
                open={openEditor}
                onClose={() => setOpenEditor(false)}
                initial={editInitial}
                onSubmit={handleSubmitEditor}
            />

            <QuestionnaireViewModal
                open={openViewer}
                onClose={() => setOpenViewer(false)}
                title={viewData.title}
                questions={viewData.questions}
            />

            <ConfirmModal
                open={openConfirm}
                onClose={() => setOpenConfirm(false)}
                onOk={onConfirmOk}
                title={confirmAction === "delete" ? "حذف پرسشنامه" : "انتخاب به عنوان پیش‌فرض"}
                content={
                    confirmAction === "delete"
                        ? "آیا از حذف این پرسشنامه مطمئن هستید؟"
                        : "این پرسشنامه به عنوان پیش‌فرض انتخاب می‌شود. ادامه می‌دهید؟"
                }
            />
        </>
    );
}
