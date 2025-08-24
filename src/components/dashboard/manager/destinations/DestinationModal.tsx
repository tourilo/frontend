// src/components/dashboard/manager/destinations/DestinationModal.tsx
"use client";

import { useEffect, useState } from "react";
import { Modal, Form, Input, InputNumber, Select, Button, Upload, App } from "antd";
import type { UploadFile, UploadProps, UploadChangeParam } from "antd/es/upload/interface";
import type { UploadRequestOption as RcCustomRequestOptions } from "rc-upload/lib/interface";
import { PlusOutlined } from "@ant-design/icons";
import { useCreateDestination, useUpdateDestination } from "@/hooks/destinations/useDestinations";
import { useUploadMedia, useRemoveMedia } from "@/hooks/media/useMedia";
import type { Destination } from "@/types/types";
import { toastError, toastSuccess } from "@/utils/toast";

type Props = {
    open: boolean;
    onClose: () => void;
    initial?: Partial<Destination> & { id?: string };
    onSaved?: () => void;
};

// ---- helpers (بدون any)
function isUploadResponse(x: unknown): x is { url: string } {
    return typeof x === "object" && x !== null && typeof (x as Record<string, unknown>).url === "string";
}

function extractUrlFromFile(f?: UploadFile): string {
    if (!f) return "";
    if (typeof f.url === "string") return f.url;
    const resp = f.response as unknown;
    if (isUploadResponse(resp)) return resp.url;
    return "";
}

export default function DestinationModal({ open, onClose, initial, onSaved }: Props) {
    const [form] = Form.useForm<Destination>();
    const { message } = App.useApp();

    const createMut = useCreateDestination();
    const updateMut = useUpdateDestination();

    // Media
    const uploadMut = useUploadMedia();
    const removeMut = useRemoveMedia();

    // Upload state
    const [fileListMain, setFileListMain] = useState<UploadFile[]>([]);
    const [fileListGallery, setFileListGallery] = useState<UploadFile[]>([]);

    useEffect(() => {
        if (!open) return;

        form.resetFields();

        const initVals: Partial<Destination> = {
            title: initial?.title ?? "",
            description: initial?.description ?? "",
            main_image_url: initial?.main_image_url ?? "",
            gallery_images: initial?.gallery_images ?? [],
            latitude: initial?.latitude,
            longitude: initial?.longitude,
            required_items: initial?.required_items ?? [],
            facilities: initial?.facilities ?? [],
        };

        // ✅ setFieldsValue تایپ‌شده
        form.setFieldsValue(initVals as Partial<Destination>);

        const mainUrl = initVals.main_image_url || "";
        setFileListMain(
            mainUrl
                ? [
                    {
                        uid: "main-1",
                        name: mainUrl.split("/").pop() || "main_image",
                        status: "done",
                        url: mainUrl,
                    },
                ]
                : []
        );

        const galleryUrls = Array.isArray(initVals.gallery_images) ? initVals.gallery_images : [];
        setFileListGallery(
            galleryUrls.map((u, idx) => ({
                uid: `g-${idx}`,
                name: u.split("/").pop() || `gallery-${idx + 1}`,
                status: "done",
                url: String(u),
            }))
        );
    }, [open, initial, form]);

    const onSubmit = async () => {
        try {
            const vals = await form.validateFields();
            if (initial?.id) {
                await updateMut.mutateAsync({ id: initial.id, body: vals });
                toastSuccess("مقصد ویرایش شد");
            } else {
                await createMut.mutateAsync(vals);
                toastSuccess("مقصد ایجاد شد");
            }
            onSaved?.();
            onClose();
        } catch (e: unknown) {
            // اگر خطای فرم نبود، پیام عمومی
            const hasFormError =
                typeof e === "object" && e !== null && "errorFields" in (e as Record<string, unknown>);
            if (!hasFormError) toastError("ذخیره با خطا مواجه شد");
        }
    };

    const galleryUrlsFromList = (list: UploadFile[]) =>
        list.map((f) => extractUrlFromFile(f)).filter(Boolean);

    // --- Upload props: Main
    const mainUploadProps: UploadProps = {
        accept: "image/*",
        listType: "picture-card",
        fileList: fileListMain,
        maxCount: 1,
        multiple: false,
        customRequest: async (opts: RcCustomRequestOptions) => {
            const file = opts.file as File;
            try {
                const res = await uploadMut.mutateAsync(file);
                const item: UploadFile = {
                    uid: crypto.randomUUID(),
                    name: res.filename,
                    status: "done",
                    url: res.url,
                };
                setFileListMain([item]);
                form.setFieldValue("main_image_url", res.url);
                opts.onSuccess?.(res, file);
                toastSuccess("تصویر اصلی آپلود شد");
            } catch (err) {
                opts.onError?.(err as Error);
            }
        },
        onRemove: async (file: UploadFile) => {
            const url = extractUrlFromFile(file);
            if (url) {
                try {
                    await removeMut.mutateAsync({ url });
                } catch {
                    /* noop */
                }
            }
            setFileListMain([]);
            form.setFieldValue("main_image_url", "");
            return true;
        },
        onChange: ({ fileList }: UploadChangeParam<UploadFile>) => {
            setFileListMain(fileList);
            const url = extractUrlFromFile(fileList[0]);
            form.setFieldValue("main_image_url", url || "");
        },
        beforeUpload: (file) => {
            const isImg = file.type?.startsWith("image/");
            if (!isImg) {
                message.error("فقط تصویر قابل آپلود است");
                return Upload.LIST_IGNORE;
            }
            return true;
        },
    };

    // --- Upload props: Gallery
    const galleryUploadProps: UploadProps = {
        accept: "image/*",
        listType: "picture-card",
        fileList: fileListGallery,
        multiple: true,
        customRequest: async (opts: RcCustomRequestOptions) => {
            const file = opts.file as File;
            try {
                const res = await uploadMut.mutateAsync(file);
                const item: UploadFile = {
                    uid: crypto.randomUUID(),
                    name: res.filename,
                    status: "done",
                    url: res.url,
                };
                setFileListGallery((prev) => {
                    const next = [...prev, item];
                    form.setFieldValue("gallery_images", galleryUrlsFromList(next));
                    return next;
                });
                opts.onSuccess?.(res, file);
                toastSuccess("تصویر به گالری اضافه شد");
            } catch (err) {
                opts.onError?.(err as Error);
            }
        },
        onRemove: async (file: UploadFile) => {
            const url = extractUrlFromFile(file);
            if (url) {
                try {
                    await removeMut.mutateAsync({ url });
                } catch {
                    /* noop */
                }
            }
            setFileListGallery((prev) => {
                const next = prev.filter((f) => f.uid !== file.uid);
                form.setFieldValue("gallery_images", galleryUrlsFromList(next));
                return next;
            });
            return true;
        },
        onChange: ({ fileList }: UploadChangeParam<UploadFile>) => {
            setFileListGallery(fileList);
            form.setFieldValue("gallery_images", galleryUrlsFromList(fileList));
        },
        beforeUpload: (file) => {
            const isImg = file.type?.startsWith("image/");
            if (!isImg) {
                message.error("فقط تصویر قابل آپلود است");
                return Upload.LIST_IGNORE;
            }
            return true;
        },
    };

    const submitting = createMut.isPending || updateMut.isPending;

    return (
        <Modal
            className="full-modal"
            open={open}
            onCancel={onClose}
            title={initial?.id ? "ویرایش مقصد" : "ایجاد مقصد جدید"}
            footer={
                <div className="flex gap-3">
                    <Button onClick={onClose}>انصراف</Button>
                    <Button type="primary" loading={submitting} onClick={onSubmit}>
                        ذخیره
                    </Button>
                </div>
            }
            centered
            destroyOnHidden
        >
            <Form
                form={form}
                layout="vertical"
                initialValues={{
                    title: "",
                    description: "",
                    main_image_url: "",
                    gallery_images: [],
                    latitude: undefined,
                    longitude: undefined,
                    required_items: [],
                    facilities: [],
                }}
            >
                <Form.Item name="title" label="عنوان" rules={[{ required: true, message: "عنوان را وارد کنید" }]}>
                    <Input placeholder="مثلاً: Mount Damavand" />
                </Form.Item>

                <Form.Item name="description" label="توضیحات">
                    <Input.TextArea rows={4} placeholder="توضیح کوتاه درباره مقصد…" />
                </Form.Item>

                {/* تصویر اصلی */}
                <Form.Item label="تصویر اصلی" tooltip="یک تصویر به‌عنوان کاور مقصد">
                    <Upload {...mainUploadProps}>
                        {fileListMain.length >= 1 ? null : (
                            <div>
                                <PlusOutlined />
                                <div style={{ marginTop: 8 }}>آپلود</div>
                            </div>
                        )}
                    </Upload>
                    <Form.Item name="main_image_url" noStyle>
                        <Input type="hidden" />
                    </Form.Item>
                </Form.Item>

                {/* گالری */}
                <Form.Item label="گالری تصاویر" tooltip="می‌توانید چند تصویر اضافه کنید">
                    <Upload {...galleryUploadProps}>
                        <div>
                            <PlusOutlined />
                            <div style={{ marginTop: 8 }}>افزودن</div>
                        </div>
                    </Upload>
                    <Form.Item name="gallery_images" noStyle>
                        <Select mode="tags" style={{ display: "none" }} />
                    </Form.Item>
                </Form.Item>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    <Form.Item name="latitude" label="Latitude">
                        <InputNumber className="w-full" step={0.0001} placeholder="35.9523" />
                    </Form.Item>
                    <Form.Item name="longitude" label="Longitude">
                        <InputNumber className="w-full" step={0.0001} placeholder="52.1096" />
                    </Form.Item>
                </div>

                <Form.Item name="required_items" label="لوازم موردنیاز (Tags)">
                    <Select mode="tags" tokenSeparators={[","]} placeholder="مثلاً: کفش کوهنوردی، لباس گرم" />
                </Form.Item>

                <Form.Item name="facilities" label="امکانات (Tags)">
                    <Select mode="tags" tokenSeparators={[","]} placeholder="مثلاً: راهنمای محلی، پارکینگ" />
                </Form.Item>
            </Form>
        </Modal>
    );
}
