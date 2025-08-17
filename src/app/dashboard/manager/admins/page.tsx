// src/app/dashboard/manager/admins/page.tsx
"use client";

import { useState } from "react";
import {
    Input, Button, Card, Pagination, Empty, Skeleton,
} from "antd";
import { DeleteOutlined, PlusOutlined, SearchOutlined } from "@ant-design/icons";
import { FiEdit2 } from "react-icons/fi";
import ConfirmModal from "@/components/common/ConfirmModal";
import AdminModal from "@/components/dashboard/manager/admins/AdminModal";
import { useGetAdmins, useDeleteAdmin } from "@/hooks/admin/useAdmin";
import { toastSuccess, toastError } from "@/utils/toast";
import type { GetAdminResponse } from "@/types/types";

type Admin = {
    id: string;
    username: string;
    first_name?: string | null;
    last_name?: string | null;
};

export default function AdminsPage() {
    const [query, setQuery] = useState("");
    const [page, setPage] = useState(1);
    const pageSize = 9;

    const { data, isLoading, refetch } = useGetAdmins({
        page,
        page_size: pageSize,
        username: query || undefined,
    });

    const items: Admin[] = ((data as GetAdminResponse | undefined)?.content ?? []) as Admin[];
    const total: number = (data as GetAdminResponse | undefined)?.pageable?.total_items ?? 0;

    const [openAdminModal, setOpenAdminModal] = useState(false);
    const [editData, setEditData] = useState<Admin | null>(null);

    const [openConfirm, setOpenConfirm] = useState(false);
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const delMutation = useDeleteAdmin();

    return (
        <>
            <section className="space-y-6">
                <div className="w-full flex justify-between flex-row">
                    <h1 className="text-lg font-bold">ادمین‌ها</h1>
                    <div>
                        <Button
                            type="primary"
                            icon={<PlusOutlined />}
                            className="sm:ml-auto"
                            onClick={() => {
                                setEditData(null);
                                setOpenAdminModal(true);
                            }}
                        >
                            ایجاد ادمین جدید
                        </Button>
                    </div>
                </div>

                <div className="flex justify-between flex-col gap-4 sm:flex-row">
                    <Input
                        placeholder="جست‌وجو بر اساس نام کاربری (شماره موبایل)…"
                        prefix={<SearchOutlined className="text-gray-400" />}
                        allowClear
                        onChange={(e) => {
                            setQuery(e.target.value);
                            setPage(1);
                        }}
                        className="sm:max-w-sm"
                    />
                    <div />
                </div>

                {isLoading ? (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {Array.from({ length: 6 }).map((_, i) => (
                            <Card key={i} className="rounded-2xl border-gray-200 shadow-sm" bodyStyle={{ padding: 16 }}>
                                <Skeleton active />
                            </Card>
                        ))}
                    </div>
                ) : !items || items.length === 0 ? (
                    <Empty description="هیچ ادمینی یافت نشد" />
                ) : (
                    <>
                        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                            {items.map((admin, idx) => {
                                const fullName = [admin.first_name, admin.last_name].filter(Boolean).join(" ").trim();

                                return (
                                    <Card
                                        key={admin.id}
                                        bodyStyle={{ padding: "1rem" }}
                                        className="rounded-2xl border-gray-200 shadow-sm"
                                        title={
                                            <div className="flex items-center justify-between">
                        <span className="text-main-blue font-bold">
                          {`ادمین ${((page - 1) * pageSize + idx + 1).toLocaleString("fa-IR")}`}
                        </span>
                                                <div className="flex items-center gap-2">
                                                    <Button
                                                        type="text"
                                                        size="small"
                                                        icon={<FiEdit2 className="!text-main-blue" />}
                                                        onClick={() => {
                                                            setEditData(admin);
                                                            setOpenAdminModal(true);
                                                        }}
                                                    />
                                                    <Button
                                                        type="text"
                                                        size="small"
                                                        danger
                                                        icon={<DeleteOutlined />}
                                                        onClick={() => {
                                                            setSelectedId(admin.id);
                                                            setOpenConfirm(true);
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        }
                                    >
                                        <div className="space-y-1">
                                            <div className="font-bold">نام کاربری (شماره موبایل):</div>
                                            <div className="text-gray-800">{admin.username}</div>

                                            {fullName && (
                                                <>
                                                    <div className="font-bold mt-3">نام و نام‌خانوادگی:</div>
                                                    <div className="text-gray-800">{fullName}</div>
                                                </>
                                            )}
                                        </div>
                                    </Card>
                                );
                            })}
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

            <AdminModal
                open={openAdminModal}
                onClose={() => setOpenAdminModal(false)}
                initialData={editData}
                onSuccess={() => {
                    setOpenAdminModal(false);
                    setEditData(null);
                    toastSuccess("عملیات با موفقیت انجام شد");
                    refetch();
                }}
                onError={(msg) => toastError(msg || "خطا در انجام عملیات")}
            />

            <ConfirmModal
                open={openConfirm}
                onClose={() => setOpenConfirm(false)}
                title="حذف ادمین"
                content="آیا از حذف این ادمین مطمئن هستید؟"
                onOk={async () => {
                    if (!selectedId) return;
                    try {
                        await delMutation.mutateAsync(selectedId);
                        toastSuccess("ادمین حذف شد");
                        setOpenConfirm(false);
                        refetch();
                    } catch {
                        toastError("حذف ناموفق بود");
                    }
                }}
            />
        </>
    );
}
