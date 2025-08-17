"use client";

import { useState } from "react";
import {
    Input, Card, Pagination, Tag, Empty, Dropdown, Button, Skeleton,
} from "antd";
import {
    EllipsisOutlined, EyeOutlined, EditOutlined, DeleteOutlined, CheckCircleOutlined,
    SearchOutlined, PlusOutlined,
} from "@ant-design/icons";
import QuestionnaireModal from "@/components/dashboard/manager/questionnaires/QuestionnaireModal";
import QuestionnaireViewModal from "@/components/dashboard/manager/questionnaires/QuestionnaireViewModal";
import ConfirmModal from "@/components/common/ConfirmModal";

import {
    useExams,
    useDeleteExam,
    useSetDefaultExam,
} from "@/hooks/examination/useExamination";
import {toastError, toastSuccess} from "@/utils/toast";
import {Examination, Question} from "@/types/types";


export default function QuestionnairesPage() {
    const [query, setQuery] = useState("");
    const [page, setPage]   = useState(1);
    const pageSize = 6;

    const { data, isLoading, refetch } = useExams({
        title: query || undefined,
        page,
        page_size: pageSize,
    });

    const items: Examination[] = data?.content ?? [];
    const total = data?.pageable?.total_items ?? 0;

    // --- مودال‌ها ---
    const [openConfirm, setOpenConfirm] = useState(false);
    const [confirmAction, setConfirmAction] = useState<"delete" | "setDefault" | null>(null);
    const [selectedId, setSelectedId] = useState<string | null>(null);

    const [openEditor, setOpenEditor] = useState(false);
    const [editInitial, setEditInitial] =
        useState<{ id?: string; title?: string; question_ids?: string[] } | null>(null);

    const [openViewer, setOpenViewer] = useState(false);
    const [viewData, setViewData] = useState<{ title: string; questions: Question[] }>({ title: "", questions: [] });

    // --- Mutations ---
    const deleteMut = useDeleteExam();
    const setDefaultMut = useSetDefaultExam();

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
    const onConfirmOk = async () => {
        if (!selectedId || !confirmAction) return;
        try {
            if (confirmAction === "delete") {
                await deleteMut.mutateAsync(selectedId);
                toastSuccess("پرسشنامه حذف شد");
            } else if (confirmAction === "setDefault") {
                await setDefaultMut.mutateAsync(selectedId);
                toastSuccess("به عنوان پیش‌فرض انتخاب شد");
            }
            setOpenConfirm(false);
            refetch();
        } catch {
            toastError("عملیات با خطا مواجه شد");
        }
    };

    const openEdit = (exam: Examination) => {
        setEditInitial({
            id: exam.id,
            title: exam.title,
            question_ids: exam.questions.map((q) => q.id),
        });
        setOpenEditor(true);
    };
    const openCreate = () => {
        setEditInitial(null);
        setOpenEditor(true);
    };
    const openView = (exam: Examination) => {
        setViewData({ title: exam.title, questions: exam.questions });
        setOpenViewer(true);
    };

    return (
        <>
            <section className="space-y-6">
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

                {isLoading ? (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {Array.from({ length: 6 }).map((_, i) => (
                            <Card key={i} className="rounded-2xl border-gray-200 shadow-sm" bodyStyle={{ padding: 16 }}>
                                <Skeleton active />
                            </Card>
                        ))}
                    </div>
                ) : items.length === 0 ? (
                    <Empty description="چیزی یافت نشد" />
                ) : (
                    <>
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {items.map((exam) => (
                                <Card
                                    key={exam.id}
                                    bodyStyle={{ padding: "1rem" }}
                                    className="rounded-2xl border-gray-200 shadow-sm"
                                    title={
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <span className="font-bold">{exam.title}</span>
                                                {exam.default_examination && <Tag color="blue">پیش‌فرض</Tag>}
                                            </div>

                                            <Dropdown
                                                trigger={["click"]}
                                                menu={{
                                                    items: [
                                                        { key: "view",    label: "مشاهده",                   icon: <EyeOutlined /> },
                                                        { key: "edit",    label: "ویرایش",                    icon: <EditOutlined /> },
                                                        { key: "default", label: "انتخاب به عنوان پیش‌فرض",   icon: <CheckCircleOutlined /> },
                                                        { type: "divider" as const },
                                                        { key: "delete",  label: <span className="text-red-600">حذف</span>, icon: <DeleteOutlined className="text-red-600" /> },
                                                    ],
                                                    onClick: ({ key }) => {
                                                        if (key === "view")    openView(exam);
                                                        if (key === "edit")    openEdit(exam);
                                                        if (key === "delete")  handleDelete(exam.id);
                                                        if (key === "default") handleSetDefault(exam.id);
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
                                        {exam.questions.length === 0
                                            ? "بدون سؤال"
                                            : `${exam.questions.length.toLocaleString("fa-IR")} سؤال`}
                                    </div>
                                </Card>
                            ))}
                        </div>

                        {total > pageSize && (
                            <Pagination
                                className="pt-6 text-center"
                                current={page}
                                pageSize={pageSize}
                                total={total}
                                onChange={(p) => setPage(p)}
                            />
                        )}
                    </>
                )}
            </section>

            {/* Modal ایجاد/ویرایش */}
            <QuestionnaireModal
                open={openEditor}
                onClose={() => setOpenEditor(false)}
                initial={editInitial}
                onSubmit={async () => { await refetch(); }}
            />

            {/* Modal مشاهده */}
            <QuestionnaireViewModal
                open={openViewer}
                onClose={() => setOpenViewer(false)}
                title={viewData.title}
                questions={viewData.questions}
            />

            {/* Confirm کلی */}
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
