// src/components/common/ConfirmModal.tsx
"use client";

import { Modal } from "antd";

export default function ConfirmModal({
                                         open,
                                         onOk,
                                         onClose,
                                         title = "حذف آیتم",
                                         content = "آیا از حذف این مورد مطمئن هستید؟",
                                     }: {
    open: boolean;
    onOk: () => void;
    onClose: () => void;
    title?: string;
    content?: string;
}) {
    return (
        <Modal
            open={open}
            centered
            title={title}
            okText="تأیید"
            cancelText="انصراف"
            onOk={onOk}
            onCancel={onClose}
            destroyOnHidden
        >
            {content}
        </Modal>
    );
}
