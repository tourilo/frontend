"use client";

import { Modal, Descriptions, Tag, Empty } from "antd";
import type { Destination } from "@/types/types";

export default function DestinationViewModal({
                                                 open,
                                                 onClose,
                                                 destination,
                                             }: {
    open: boolean;
    onClose: () => void;
    destination?: Destination;
}) {
    return (
        <Modal
            className="full-modal" open={open} onCancel={onClose} footer={null} title="مشاهده مقصد" centered destroyOnHidden>
            {!destination ? (
                <Empty description="موردی برای نمایش وجود ندارد" />
            ) : (
                <div className="space-y-4">
                    <Descriptions bordered column={1} size="small">
                        <Descriptions.Item label="عنوان">{destination.title}</Descriptions.Item>
                        <Descriptions.Item label="توضیحات">{destination.description || "-"}</Descriptions.Item>
                        <Descriptions.Item label="تصویر اصلی">{destination.main_image_url || "-"}</Descriptions.Item>
                        <Descriptions.Item label="مختصات">
                            {destination.latitude != null && destination.longitude != null
                                ? `${destination.latitude}, ${destination.longitude}`
                                : "-"}
                        </Descriptions.Item>
                    </Descriptions>

                    {destination.gallery_images?.length ? (
                        <div>
                            <div className="mb-1 font-bold">گالری تصاویر</div>
                            <div className="flex flex-wrap gap-2">
                                {destination.gallery_images.map((url, i) => (
                                    <Tag key={i} color="blue">{url}</Tag>
                                ))}
                            </div>
                        </div>
                    ) : null}

                    {destination.required_items?.length ? (
                        <div>
                            <div className="mb-1 font-bold">لوازم موردنیاز</div>
                            <div className="flex flex-wrap gap-2">
                                {destination.required_items.map((x, i) => (
                                    <Tag key={i}>{x}</Tag>
                                ))}
                            </div>
                        </div>
                    ) : null}

                    {destination.facilities?.length ? (
                        <div>
                            <div className="mb-1 font-bold">امکانات</div>
                            <div className="flex flex-wrap gap-2">
                                {destination.facilities.map((x, i) => (
                                    <Tag key={i} color="green">{x}</Tag>
                                ))}
                            </div>
                        </div>
                    ) : null}
                </div>
            )}
        </Modal>
    );
}
