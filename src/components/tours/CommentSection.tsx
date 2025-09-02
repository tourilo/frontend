"use client";

import { useState, useMemo } from "react";
import {
    Alert,
    Button,
    Empty,
    Form,
    Input,
    Pagination,
    Spin,
    Typography,
    Avatar,
} from "antd";
import { useCreateComment, useValidComments } from "@/hooks/comments/useComments";
import { toastError, toastSuccess } from "@/utils/toast";

type Props = {
    entityId: string; // شناسه‌ی تور
};

function initials(name?: string) {
    if (!name) return "";
    const parts = name.trim().split(/\s+/);
    const first = parts[0]?.[0] ?? "";
    const last = parts.length > 1 ? parts[parts.length - 1][0] ?? "" : "";
    return (first + last).toUpperCase();
}

export default function CommentSection({ entityId }: Props) {
    const [page, setPage] = useState(1);
    const pageSize = 6;

    // کوئری دریافت لیست نظرات معتبر
    const { data, isLoading, isError, error, refetch, isFetching } = useValidComments(
        { entity_id: entityId, entity_type: "tour", page, page_size: pageSize },
        true
    );

    // Mutation ارسال نظر
    const { mutateAsync: createComment, isPending } = useCreateComment();

    const totalItems = data?.pageable?.total_items ?? 0;
    const comments = data?.content ?? [];

    const [form] = Form.useForm();

    async function onSubmit(values: { text: string }) {
        try {
            await createComment({
                entity_type: "tour",
                entity_id: entityId,
                text: values.text,
            });
            form.resetFields();
            toastSuccess("نظر شما ثبت شد و پس از تأیید نمایش داده می‌شود.");
            refetch();
        } catch  {
            toastError( "خطا در ثبت نظر.");
        }
    }

    const header = useMemo(
        () => (
            <div className="mb-4 flex items-center justify-between">
                <Typography.Title level={4} className="!m-0">
                    نظرات کاربران
                </Typography.Title>
            </div>
        ),
        []
    );

    return (
        <section dir="rtl" className="mt-12 rounded-2xl border border-gray-200 bg-white p-4 md:p-6">
            {header}

            {/* فرم ارسال نظر */}
            <div className="mb-6 rounded-xl border border-gray-100 p-4">
                <Form form={form} layout="vertical" onFinish={onSubmit} disabled={isPending}>
                    <Form.Item
                        name="text"
                        label="ثبت نظر"
                        rules={[
                            { required: true, message: "متن نظر را وارد کنید." },
                            { min: 5, message: "حداقل ۵ کاراکتر." },
                        ]}
                    >
                        <Input.TextArea rows={4} placeholder="نظر خود را درباره این تور بنویسید..." />
                    </Form.Item>
                    <div className="flex items-center gap-3">
                        <Button type="primary" htmlType="submit" loading={isPending}>
                            ارسال نظر
                        </Button>
                        <Button htmlType="button" onClick={() => form.resetFields()} disabled={isPending}>
                            پاک کردن
                        </Button>
                    </div>
                </Form>
            </div>

            {/* لیست نظرات */}
            {isLoading ? (
                <div className="flex items-center justify-center py-10">
                    <Spin />
                </div>
            ) : isError ? (
                <Alert
                    type="error"
                    showIcon
                    message="خطا در دریافت نظرات"
                    description={error?.message || "لطفاً دوباره تلاش کنید."}
                />
            ) : comments.length === 0 ? (
                <Empty description="نظری ثبت نشده است." />
            ) : (
                <>
                    <ul className="space-y-4">
                        {comments.map((c) => (
                            <li key={c.id} className="rounded-xl border border-gray-100 p-4">
                                {/* هدر نظر: آواتار + نام + تاریخ */}
                                <div className="mb-2 flex items-center justify-between gap-3">
                                    <div className="flex items-center gap-3">
                                        <Avatar src={c.profile_image ?? undefined}>
                                            {!c.profile_image ? initials(c.full_name) : null}
                                        </Avatar>
                                        <div className="flex flex-col">
                                            <span className="text-sm font-semibold text-gray-800">{c.full_name}</span>
                                            <span className="text-[11px] text-gray-400 md:hidden">
                        {new Date(c.created_at).toLocaleString("fa-IR")}
                      </span>
                                        </div>
                                    </div>
                                    <div className="hidden text-xs text-gray-400 md:block">
                                        {new Date(c.created_at).toLocaleString("fa-IR")}
                                    </div>
                                </div>

                                {/* متن نظر */}
                                <p className="text-[0.8rem] text-gray-800 leading-7">{c.text}</p>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-4 flex items-center justify-between">
                        <div className="text-xs text-gray-400">{isFetching ? "در حال به‌روزرسانی..." : "‌"}</div>
                        <Pagination
                            current={page}
                            pageSize={pageSize}
                            total={totalItems}
                            showSizeChanger={false}
                            onChange={(p) => setPage(p)}
                        />
                    </div>
                </>
            )}
        </section>
    );
}
