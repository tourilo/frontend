"use client";

import { useState, useMemo } from "react";
import {
    Avatar,
    Button,
    Select,
    Space,
    Table,
    Tag,
    Tooltip,
    Typography,
} from "antd";
import type { ColumnsType } from "antd/es/table";
import {
    CheckCircleOutlined,
    DeleteOutlined,
    UserOutlined,
} from "@ant-design/icons";
import { useComments, useDeleteComment } from "@/hooks/comments/useComments";
import type { Comment, GetCommentsParams } from "@/types/types";
import ConfirmModal from "@/components/common/ConfirmModal";
import VerifyCommentModal from "@/components/dashboard/manager/comments/VerifyCommentModal";
import { toastError, toastSuccess } from "@/utils/toast";

function formatDate(iso: string) {
    try {
        return new Date(iso).toLocaleString("fa-IR");
    } catch {
        return iso;
    }
}

function initials(name?: string) {
    if (!name) return "";
    const parts = name.trim().split(/\s+/);
    const first = parts[0]?.[0] ?? "";
    const last = parts.length > 1 ? parts[parts.length - 1][0] ?? "" : "";
    return (first + last).toUpperCase();
}

export default function Page() {
    // فیلترها و صفحه‌بندی
    const [entityType, setEntityType] = useState<"tour" | "plan" | undefined>(
        undefined
    );
    const [page, setPage] = useState(1);
    const [pageSize] = useState(10);

    const params: GetCommentsParams = useMemo(
        () => ({
            page,
            page_size: pageSize,
            entity_type: entityType,
        }),
        [page, pageSize, entityType]
    );

    const { data, isLoading } = useComments(params, true);
    const total = data?.pageable?.total_items ?? 0;
    const rows = data?.content ?? [];

    // verify modal state
    const [verifyOpen, setVerifyOpen] = useState(false);
    const [currentId, setCurrentId] = useState<string | undefined>(undefined);
    const [currentValidate, setCurrentValidate] = useState<boolean | undefined>(
        undefined
    );

    // delete confirm state
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [deleteId, setDeleteId] = useState<string | undefined>(undefined);
    const { mutateAsync: deleteComment } = useDeleteComment();

    function openVerifyModal(record: Comment) {
        setCurrentId(record.id);
        setCurrentValidate(record.validate);
        setVerifyOpen(true);
    }

    function openDelete(record: Comment) {
        setDeleteId(record.id);
        setDeleteOpen(true);
    }

    async function onConfirmDelete() {
        if (!deleteId) return;
        try {
            await deleteComment(deleteId);
            toastSuccess("نظر حذف شد.");
        } catch {
            toastError("خطا در حذف نظر.");
        } finally {
            setDeleteOpen(false);
            setDeleteId(undefined);
        }
    }

    const columns: ColumnsType<Comment> = [
        {
            title: "کاربر",
            key: "user",
            width: 220,
            render: (_: unknown, record: Comment) => (
                <div className="flex items-center gap-3">
                    <Avatar
                        src={record.profile_image ?? undefined}
                        icon={!record.profile_image ? <UserOutlined /> : undefined}
                    >
                        {!record.profile_image ? initials(record.full_name) : null}
                    </Avatar>
                    <div className="flex flex-col">
                        <span className="font-medium text-gray-800">{record.full_name}</span>
                        <span className="text-[11px] text-gray-400 md:hidden">
              {formatDate(record.created_at)}
            </span>
                    </div>
                </div>
            ),
        },

        {
            title: "نوع",
            dataIndex: "entity_type",
            key: "entity_type",
            width: 90,
            responsive: ["md"],
            render: (t: Comment["entity_type"]) =>
                t === "tour" ? <Tag color="blue">تور</Tag> : <Tag color="purple">پلن</Tag>,
        },

        {
            title: "متن نظر",
            dataIndex: "text",
            key: "text",
            ellipsis: true,
            render: (v: Comment["text"]) => <span className="leading-7">{v}</span>,
        },

        {
            title: "تاریخ",
            dataIndex: "created_at",
            key: "created_at",
            width: 170,
            responsive: ["md"],
            render: (v: Comment["created_at"]) => (
                <span className="text-xs text-gray-500">{formatDate(v)}</span>
            ),
        },

        {
            title: "وضعیت",
            key: "status",
            width: 140,
            render: (_: unknown, r: Comment) => {
                if (!r.check) {
                    return <Tag color="default">بررسی نشده</Tag>;
                }
                return r.validate ? (
                    <Tag color="success">تأیید شده</Tag>
                ) : (
                    <Tag color="error">تأیید نشده</Tag>
                );
            },
        },

        {
            title: "عملیات",
            key: "actions",
            width: 110,
            align: "center",
            render: (_: unknown, record: Comment) => (
                <Space>
                    <Tooltip title="تأیید/رد">
                        <Button
                            type="text"
                            icon={<CheckCircleOutlined />}
                            onClick={() => openVerifyModal(record)}
                        />
                    </Tooltip>
                    <Tooltip title="حذف">
                        <Button
                            type="text"
                            danger
                            icon={<DeleteOutlined />}
                            onClick={() => openDelete(record)}
                        />
                    </Tooltip>
                </Space>
            ),
        },
    ];

    return (
        <section className="space-y-6">
            <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <Typography.Title level={4} className="!m-0">
                    مدیریت نظرات
                </Typography.Title>

                <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">فیلتر نوع:</span>
                    <Select
                        value={entityType}
                        onChange={setEntityType}
                        allowClear
                        placeholder="همه"
                        style={{ width: 160 }}
                        options={[
                            { value: "tour", label: "تور" },
                            { value: "plan", label: "پلن" },
                        ]}
                    />
                </div>
            </div>

            <div className="overflow-x-auto">
                <Table<Comment>
                    rowKey="id"
                    loading={isLoading}
                    dataSource={rows}
                    columns={columns}
                    scroll={{ x: true }}
                    pagination={{
                        current: page,
                        pageSize,
                        total,
                        onChange: (p) => setPage(p),
                        showSizeChanger: false,
                    }}
                />
            </div>

            <VerifyCommentModal
                open={verifyOpen}
                onClose={() => setVerifyOpen(false)}
                commentId={currentId}
                defaultValidate={currentValidate}
            />

            <ConfirmModal
                open={deleteOpen}
                title="حذف نظر"
                content="آیا از حذف این نظر اطمینان دارید؟ این عمل قابل بازگشت نیست."
                onOk={onConfirmDelete}
                onClose={() => setDeleteOpen(false)}
            />
        </section>
    );
}
