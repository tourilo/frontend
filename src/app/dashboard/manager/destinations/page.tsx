"use client";

import { useState } from "react";
import {
    Input, Card, Pagination, Empty, Dropdown, Button, Skeleton, Tag,
} from "antd";
import {
    EllipsisOutlined, EyeOutlined, EditOutlined, DeleteOutlined, PlusOutlined,
} from "@ant-design/icons";
import ConfirmModal from "@/components/common/ConfirmModal";
import DestinationModal from "@/components/dashboard/manager/destinations/DestinationModal";
import DestinationViewModal from "@/components/dashboard/manager/destinations/DestinationViewModal";

import { useDestinations, useDeleteDestination } from "@/hooks/destinations/useDestinations";
import type { Destination } from "@/types/types";
import { toastError, toastSuccess } from "@/utils/toast";

export default function DestinationsPage() {
    const [query, setQuery] = useState("");
    const [page, setPage] = useState(1);
    const pageSize = 6;

    const { data, isLoading, refetch } = useDestinations({
        title: query || undefined,
        page,
        page_size: pageSize,
    });

    const items: Destination[] = data?.content ?? [];
    const total = data?.pageable?.total_items ?? 0;

    // modal states
    const [openEditor, setOpenEditor] = useState(false);
    const [editInitial, setEditInitial] = useState<Partial<Destination> & { id?: string } | null>(null);

    const [openViewer, setOpenViewer] = useState(false);
    const [viewItem, setViewItem] = useState<Destination | null>(null);

    const [openConfirm, setOpenConfirm] = useState(false);
    const [selectedId, setSelectedId] = useState<string | null>(null);

    // mutations
    const deleteMut = useDeleteDestination();

    const handleCreate = () => {
        setEditInitial(null);
        setOpenEditor(true);
    };

    const handleEdit = (d: Destination) => {
        setEditInitial(d);
        setOpenEditor(true);
    };

    const handleView = (d: Destination) => {
        setViewItem(d);
        setOpenViewer(true);
    };

    const handleDelete = (id: string) => {
        setSelectedId(id);
        setOpenConfirm(true);
    };

    const onConfirmOk = async () => {
        if (!selectedId) return;
        try {
            await deleteMut.mutateAsync(selectedId);
            toastSuccess("مقصد حذف شد");
            setOpenConfirm(false);
            refetch();
        } catch {
            toastError("حذف با خطا مواجه شد");
        }
    };

    return (
        <>
            <section className="space-y-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-lg font-bold">مدیریت مقاصد</h1>
                    <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
                        افزودن مقصد
                    </Button>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <Input
                        placeholder="جست‌وجوی مقصد…"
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
                    <Empty description="مقصدی یافت نشد" />
                ) : (
                    <>
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {items.map((d) => (
                                <Card
                                    key={d.id}
                                    bodyStyle={{ padding: "1rem" }}
                                    className="rounded-2xl border-gray-200 shadow-sm"
                                    title={
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <span className="font-bold">{d.title}</span>
                                                {d.facilities?.length ? <Tag color="blue">{d.facilities.length} امکانات</Tag> : null}
                                            </div>

                                            <Dropdown
                                                trigger={["click"]}
                                                placement="bottomLeft"
                                                menu={{
                                                    items: [
                                                        { key: "view", label: "مشاهده", icon: <EyeOutlined /> },
                                                        { key: "edit", label: "ویرایش", icon: <EditOutlined /> },
                                                        { type: "divider" as const },
                                                        { key: "delete", label: <span className="text-red-600">حذف</span>, icon: <DeleteOutlined className="text-red-600" /> },
                                                    ],
                                                    onClick: ({ key }) => {
                                                        if (key === "view") handleView(d);
                                                        if (key === "edit") handleEdit(d);
                                                        if (key === "delete") handleDelete(d.id);
                                                    },
                                                }}
                                            >
                                                <Button type="text" icon={<EllipsisOutlined />} />
                                            </Dropdown>
                                        </div>
                                    }
                                >
                                    <div className="text-sm text-gray-600 line-clamp-3">{d.description}</div>
                                    <div className="mt-3 text-xs text-gray-500">
                                        {d.latitude != null && d.longitude != null
                                            ? `(${d.latitude.toFixed?.(4) ?? d.latitude}, ${d.longitude.toFixed?.(4) ?? d.longitude})`
                                            : "مختصات ثبت نشده"}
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

            {/* ایجاد/ویرایش */}
            <DestinationModal
                open={openEditor}
                onClose={() => setOpenEditor(false)}
                initial={editInitial ?? undefined}
                onSaved={async () => { setOpenEditor(false); await refetch(); }}
            />

            {/* مشاهده */}
            <DestinationViewModal
                open={openViewer}
                onClose={() => setOpenViewer(false)}
                destination={viewItem ?? undefined}
            />

            {/* تایید حذف */}
            <ConfirmModal
                open={openConfirm}
                onClose={() => setOpenConfirm(false)}
                onOk={onConfirmOk}
                title="حذف مقصد"
                content="از حذف این مقصد مطمئن هستید؟"
            />
        </>
    );
}
