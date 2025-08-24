// src/components/dashboard/manager/gpt/PromptModal.tsx
"use client";

import { useEffect, useState } from "react";
import { Modal, Input, Button } from "antd";
import { toastError, toastSuccess } from "@/utils/toast";
import { useCreatePrompt, useUpdatePrompt } from "@/hooks/prompts/usePrompts";
import type { Prompt } from "@/types/types";

type Props = {
    open: boolean;
    onClose: () => void;
    initial?: Prompt;
    onSaved?: () => void;
};

export default function PromptModal({ open, onClose, initial, onSaved }: Props) {
    const [text, setText] = useState<string>("");

    const createMut = useCreatePrompt();
    const updateMut = useUpdatePrompt();

    useEffect(() => {
        if (open) setText(initial?.text ?? "");
    }, [open, initial?.id, initial?.text]);

    const submitting = createMut.isPending || updateMut.isPending;

    const onSubmit = async () => {
        const t = text.trim();
        if (!t) return toastError("متن پرامپت را وارد کنید");
        try {
            if (initial?.id) {
                await updateMut.mutateAsync({ id: initial.id, payload: { text: t } });
                toastSuccess("پرامپت ویرایش شد");
            } else {
                await createMut.mutateAsync({ text: t });
                toastSuccess("پرامپت ایجاد شد");
            }
            onSaved?.();
            onClose();
        } catch {
            /* خطاها توسط اینترسپتور هندل می‌شوند */
        }
    };

    return (
        <Modal
            className="full-modal"
            open={open}
            onCancel={onClose}
            title={initial?.id ? "ویرایش پرامپت" : "ایجاد پرامپت جدید"}
            centered
            destroyOnHidden
            footer={
                <div className="flex gap-3">
                    <Button onClick={onClose} disabled={submitting}>
                        انصراف
                    </Button>
                    <Button type="primary" loading={submitting} onClick={onSubmit}>
                        ذخیره
                    </Button>
                </div>
            }
        >
            <Input.TextArea
                autoSize={{ minRows: 6, maxRows: 14 }}
                placeholder="متن پرامپت..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                dir="rtl"
            />
        </Modal>
    );
}
