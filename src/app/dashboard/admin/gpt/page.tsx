// src/app/dashboard/manager/gpt/page.tsx
"use client";

import {useEffect, useMemo, useState} from "react";
import { Button, Card, Empty, Input, Pagination, Skeleton, Tag } from "antd";
import { PlusOutlined, DeleteOutlined, SearchOutlined } from "@ant-design/icons";
import { FiEdit2 } from "react-icons/fi";
import dayjs from "dayjs";
import { toastSuccess } from "@/utils/toast";
import { usePrompts, useDeletePrompt } from "@/hooks/prompts/usePrompts";
import type {PagedResponse, Prompt} from "@/types/types";
import PromptModal from "@/components/dashboard/manager/gpt/PromptModal";
import ConfirmModal from "@/components/common/ConfirmModal";

export default function GptManagerPage() {
    const [query, setQuery] = useState<string>("");
    const [debouncedQuery, setDebouncedQuery] = useState("");


    useEffect(() => {
        const id = setTimeout(() => setDebouncedQuery(query.trim()), 400);
        return () => clearTimeout(id);
    }, [query]);

    const [page, setPage] = useState<number>(1);
    const pageSize = 9;


    const { data, isLoading, refetch } = usePrompts({ page, page_size: pageSize ,text: debouncedQuery || undefined,});

    const paged = data as PagedResponse<Prompt> | undefined;
    const items: Prompt[] = useMemo(()=>paged?.content ?? [],[paged?.content]);
    const total = paged?.pageable?.total_items ?? 0;

    // ایجاد/ویرایش
    const [openModal, setOpenModal] = useState(false);
    const [editPrompt, setEditPrompt] = useState<Prompt | null>(null);

    // حذف با ConfirmModal
    const delMut = useDeletePrompt();
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [deleting, setDeleting] = useState<Prompt | null>(null);

    const filtered = useMemo(() => {
        const q = query.trim();
        if (!q) return items;
        return items.filter((p) => p.text?.includes(q));
    }, [items, query]);

    const openDeleteConfirm = (p: Prompt) => {
        setDeleting(p);
        setConfirmOpen(true);
    };

    const handleDelete = async () => {
        if (!deleting?.id) return;
        try {
            await delMut.mutateAsync(deleting.id);
            toastSuccess("پرامپت حذف شد");
            setConfirmOpen(false);
            setDeleting(null);
            refetch();
        } catch {
            // خطاها توسط اینترسپتور نمایش داده می‌شوند
        }
    };

    return (
        <>
            <section className="space-y-6" dir="rtl">
                <div className="flex items-center justify-between">
                    <h1 className="text-lg font-bold">مدیریت پرامپت‌ها (GPT)</h1>
                    <Button
                        type="primary"
                        icon={<PlusOutlined />}
                        onClick={() => {
                            setEditPrompt(null);
                            setOpenModal(true);
                        }}
                    >
                        ایجاد پرامپت جدید
                    </Button>
                </div>

                <div className="flex items-center">
                    <Input
                        placeholder="جست‌وجوی متنی…"
                        prefix={<SearchOutlined className="text-gray-400" />}
                        allowClear
                        className="max-w-sm"
                        value={query}
                        onChange={(e) => {
                            setQuery(e.target.value);
                            setPage(1);
                        }}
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
                ) : filtered.length === 0 ? (
                    <Empty description="موردی یافت نشد" />
                ) : (
                    <>
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {filtered.map((p) => (
                                <Card
                                    key={p.id}
                                    className="rounded-2xl border-gray-200 shadow-sm"
                                    bodyStyle={{ padding: 16 }}
                                    title={
                                        <div className="flex items-center justify-between">
                                            <Tag color="blue" className="font-bold">
                                                {dayjs(p.created_at).format("YYYY/MM/DD HH:mm")}
                                            </Tag>
                                            <div className="flex items-center gap-1">
                                                <Button
                                                    type="text"
                                                    size="small"
                                                    icon={<FiEdit2 className="!text-main-blue" />}
                                                    onClick={() => {
                                                        setEditPrompt(p);
                                                        setOpenModal(true);
                                                    }}
                                                />
                                                <Button
                                                    type="text"
                                                    size="small"
                                                    danger
                                                    icon={<DeleteOutlined />}
                                                    onClick={() => openDeleteConfirm(p)}
                                                    loading={delMut.isPending && deleting?.id === p.id}
                                                />
                                            </div>
                                        </div>
                                    }
                                >
                                    <p className="text-sm leading-7 text-gray-700 line-clamp-6">{p.text}</p>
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

            {/* Create / Edit modal */}
            {(openModal)&&(
                <PromptModal
                    open={openModal}
                    onClose={() => setOpenModal(false)}
                    initial={editPrompt || undefined}
                    onSaved={() => {
                        setEditPrompt(null);
                        refetch();
                    }}
                />
            )}

            {/* Delete confirm */}
            <ConfirmModal
                open={confirmOpen}
                onClose={() => setConfirmOpen(false)}
                onOk={handleDelete}
                title="حذف پرامپت"
                content={"آیا از حذف این مورد مطمئن هستید؟"}
            />
        </>
    );
}
