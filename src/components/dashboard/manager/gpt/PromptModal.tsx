// src/components/dashboard/manager/gpt/PromptModal.tsx
"use client";

import { useEffect, useState } from "react";
import { Modal, Input, Button, Select } from "antd";
import { toastError, toastSuccess } from "@/utils/toast";
import { useCreatePrompt, useUpdatePrompt } from "@/hooks/prompts/usePrompts";
import type { Prompt, GptModel } from "@/types/types";
import { GPT_MODEL_OPTIONS } from "@/types/types";

type Props = {
    open: boolean;
    onClose: () => void;
    initial?: Prompt;
    onSaved?: () => void;
};

export default function PromptModal({ open, onClose, initial, onSaved }: Props) {
    const [text, setText] = useState<string>("");
    const [gptModel, setGptModel] = useState<GptModel>("o3");

    const createMut = useCreatePrompt();
    const updateMut = useUpdatePrompt();

    useEffect(() => {
        if (open) {
            setText(initial?.text ?? "");
            setGptModel(initial?.gpt_model ?? "o3");
        }
    }, [open, initial?.id, initial?.text, initial?.gpt_model]);

    const submitting = createMut.isPending || updateMut.isPending;

    const onSubmit = async () => {
        const t = text.trim();
        if (!t) return toastError("متن پرامپت را وارد کنید");
        try {
            if (initial?.id) {
                await updateMut.mutateAsync({ id: initial.id, payload: { text: t, gpt_model: gptModel } });
                toastSuccess("پرامپت ویرایش شد");
            } else {
                await createMut.mutateAsync({ text: t, gpt_model: gptModel });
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
            <div className="flex flex-col gap-4">
                <div>
                    <label className="block mb-2 text-sm font-medium">مدل GPT</label>
                    <Select
                        className="w-full"
                        value={gptModel}
                        onChange={(val) => setGptModel(val)}
                        options={GPT_MODEL_OPTIONS}
                        placeholder="انتخاب مدل..."
                    />
                </div>
                <div>
                    <label className="block mb-2 text-sm font-medium">متن پرامپت</label>
                    <Input.TextArea
                        autoSize={{ minRows: 6, maxRows: 14 }}
                        placeholder="متن پرامپت..."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        dir="rtl"
                    />
                </div>
            </div>
        </Modal>
    );
}
