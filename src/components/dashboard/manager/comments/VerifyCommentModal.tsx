"use client";

import { useEffect, useMemo } from "react";
import {
    Modal,
    Radio,
    Form,
    Typography,
    Avatar,
    Tag,
    Divider,
    Skeleton,
    Alert,
} from "antd";
import { UserOutlined } from "@ant-design/icons";
import { useVerifyComment, useComment } from "@/hooks/comments/useComments";
import type { Comment } from "@/types/types";

type Props = {
    open: boolean;
    onClose: () => void;
    commentId?: string | undefined;
    defaultValidate?: boolean | undefined;
};

function formatDate(iso?: string) {
    if (!iso) return "-";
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

function StatusTag(r?: Pick<Comment, "check" | "validate">) {
    if (!r) return null;
    if (!r.check) return <Tag>بررسی نشده</Tag>;
    return r.validate ? <Tag color="success">تأیید شده</Tag> : <Tag color="error">تأیید نشده</Tag>;
}

export default function VerifyCommentModal({
                                               open,
                                               onClose,
                                               commentId,
                                               defaultValidate,
                                           }: Props) {
    const [form] = Form.useForm<{ validate: boolean }>();
    const { mutateAsync: verify, isPending } = useVerifyComment();

    // فقط وقتی مودال باز است و id داریم، درخواست بزن
    const { data, isLoading, isError, error } = useComment(
        open && commentId ? commentId : undefined,
        open && !!commentId
    );

    useEffect(() => {
        if (open) {
            form.setFieldsValue({ validate: Boolean(defaultValidate) });
        }
    }, [open, defaultValidate, form]);

    async function onOk() {
        const values = await form.validateFields();
        if (!commentId) return;
        await verify({ id: commentId, validate: values.validate });
        onClose();
    }

    const header = useMemo(() => {
        if (isLoading) {
            return (
                <div className="mb-3">
                    <Skeleton avatar paragraph={{ rows: 2 }} active />
                </div>
            );
        }
        if (isError) {
            return (
                <Alert
                    type="error"
                    showIcon
                    message="خطا در دریافت اطلاعات نظر"
                    description={error?.message || "لطفاً دوباره تلاش کنید."}
                    className="mb-3"
                />
            );
        }
        if (!data) return null;

        return (
            <div className="mb-3">
                <div className="flex items-center gap-3">
                    <Avatar
                        src={data.profile_image ?? undefined}
                        icon={!data.profile_image ? <UserOutlined /> : undefined}
                    >
                        {!data.profile_image ? initials(data.full_name) : null}
                    </Avatar>
                    <div className="flex flex-col">
                        <Typography.Text className="font-medium text-gray-800">
                            {data.full_name}
                        </Typography.Text>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                            <span>{formatDate(data.created_at)}</span>
                            <span>•</span>
                            <span>
                {data.entity_type === "tour" ? (
                    <Tag color="blue" className="!m-0">تور</Tag>
                ) : (
                    <Tag color="purple" className="!m-0">پلن</Tag>
                )}
              </span>
                            <span>•</span>
                            <StatusTag check={data.check} validate={data.validate} />
                        </div>
                    </div>
                </div>

                <Typography.Paragraph className="!mt-3 !mb-0 leading-7">
                    {data.text}
                </Typography.Paragraph>
            </div>
        );
    }, [data, isLoading, isError, error]);

    return (
        <Modal
            open={open}
            onOk={onOk}
            onCancel={onClose}
            okText="ثبت وضعیت"
            cancelText="انصراف"
            confirmLoading={isPending}
            title="تأیید یا رد نظر"
        >
            {header}
            <Divider className="!my-3" />

            <Typography.Paragraph className="!mb-2">
                وضعیت این نظر را انتخاب کنید:
            </Typography.Paragraph>

            <Form form={form} layout="vertical">
                <Form.Item
                    name="validate"
                    rules={[{ required: true, message: "وضعیت را انتخاب کنید." }]}
                >
                    <Radio.Group>
                        <Radio value={true}>تأیید شده</Radio>
                        <Radio value={false}>رد شده</Radio>
                    </Radio.Group>
                </Form.Item>
            </Form>
        </Modal>
    );
}
