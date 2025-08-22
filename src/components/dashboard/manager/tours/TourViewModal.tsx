"use client";

import { Modal, Descriptions, Tag } from "antd";
import type { Tour } from "@/types/types";

type Props = { open: boolean; onClose: () => void; tour: Tour };

export default function TourViewModal({ open, onClose, tour }: Props) {
    const map: Record<string, string> = { economic: "اقتصادی", popular: "محبوب‌ترین", event: "ایونت" };

    return (
        <Modal
            className="full-modal" open={open} onCancel={onClose} footer={null} title="مشاهده تور" centered>
            <Descriptions column={1} bordered size="small">
                <Descriptions.Item label="عنوان">{tour.title}</Descriptions.Item>
                <Descriptions.Item label="توضیحات">{tour.description || "—"}</Descriptions.Item>
                <Descriptions.Item label="مبدا">{tour.origin || "—"}</Descriptions.Item>
                <Descriptions.Item label="مقصد">{tour.destination || "—"}</Descriptions.Item>
                <Descriptions.Item label="دسته‌بندی">
                    <Tag>{tour.category || "—"}</Tag>
                </Descriptions.Item>
                <Descriptions.Item label="نوع تور">
                    <Tag color="green">{map[tour.tour_category ?? ""] ?? "—"}</Tag>
                </Descriptions.Item>
                <Descriptions.Item label="قیمت">
                    {tour.price != null ? Number(tour.price).toLocaleString("fa-IR") : "—"}
                </Descriptions.Item>
                <Descriptions.Item label="اقامت">{tour.settlement || "—"}</Descriptions.Item>
                <Descriptions.Item label="حمل‌ونقل">{tour.transport || "—"}</Descriptions.Item>
                <Descriptions.Item label="امکانات">{(tour.facilities ?? []).join("، ") || "—"}</Descriptions.Item>
                <Descriptions.Item label="لوازم">{(tour.required_items ?? []).join("، ") || "—"}</Descriptions.Item>
            </Descriptions>
        </Modal>
    );
}
