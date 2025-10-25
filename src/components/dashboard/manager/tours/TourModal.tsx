"use client";

import { useEffect, useMemo, useState } from "react";
import {
    Modal, Form, Input, InputNumber, Select, Switch,
    Button, Upload
} from "antd";
import type { UploadFile, UploadProps, UploadChangeParam } from "antd/es/upload/interface";
import type { UploadRequestOption as RcCustomRequestOptions } from "rc-upload/lib/interface";
import { PlusOutlined } from "@ant-design/icons";
import { useCreateTour, useUpdateTour } from "@/hooks/tours/useTours";
import { useUploadMedia, useRemoveMedia } from "@/hooks/media/useMedia";
import { useDestinations } from "@/hooks/destinations/useDestinations";
import type { Destination, Tour, CreateTourDto, UpdateTourDto } from "@/types/types";
import dynamic from "next/dynamic";
import {toastSuccess} from "@/utils/toast";
const PersianDateTimePicker = dynamic(() => import("@/components/common/PersianDateTimePicker"), { ssr: false });
type Props = {
    open: boolean;
    onClose: () => void;
    initial?: Partial<Tour> & { id?: string };
    onSaved?: () => void;
};

const CATEGORY_LABELS = [
    "ساحل","جنگل","کویر","شهری","خارجی","مذهبی","کوهستانی","تاریخی","سایر",
];

const TOUR_CATEGORY_OPTIONS = [
    {value:'none',label: "هیچکدام"},
    { value: "economic", label: "اقتصادی" },
    { value: "popular",  label: "محبوب‌ترین" },
    { value: "event",    label: "ایونت" },
];

function isUploadResponse(x: unknown): x is { url: string; filename?: string } {
    return typeof x === "object" && x !== null && typeof (x as Record<string, unknown>).url === "string";
}
function extractUrlFromFile(f?: UploadFile): string {
    if (!f) return "";
    if (typeof f.url === "string") return f.url;
    const resp = f.response as unknown;
    if (isUploadResponse(resp)) return resp.url;
    return "";
}

export default function TourModal({ open, onClose, initial, onSaved }: Props) {
    const [form] = Form.useForm<CreateTourDto | UpdateTourDto>();

    const createMut = useCreateTour();
    const updateMut = useUpdateTour();

    // آپلود
    const uploadMut = useUploadMedia();
    const removeMut = useRemoveMedia();

    // لیست مقاصد برای Select مقصد
    const { data: destPaged } = useDestinations({ page: 1, page_size: 100 });
    const destinationOptions = useMemo(
        () =>
            (destPaged?.content ?? []).map((d: Destination) => ({
                value: d.id,
                label: d.title,
            })),
        [destPaged]
    );

    // state آپلودها
    const [fileListMain, setFileListMain] = useState<UploadFile[]>([]);
    const [fileListGallery, setFileListGallery] = useState<UploadFile[]>([]);

    useEffect(() => {
        if (!open) return;

        form.resetFields();

        const init: Partial<Tour> = {
            title: initial?.title ?? "",
            description: initial?.description ?? "",
            start_date: initial?.start_date ?? "",           // ← ISO از بک‌اند (یا null)
            duration_days: initial?.duration_days ?? undefined,
            duration_nights: initial?.duration_nights ?? undefined,
            group_size: initial?.group_size ?? undefined,
            difficulty: initial?.difficulty ?? "",
            difficulty_description: initial?.difficulty_description ?? "",
            difficulty_level: initial?.difficulty_level ?? "",
            transportation: initial?.transportation ?? "",
            transport: initial?.transport ?? "",
            settlement: initial?.settlement ?? "",
            origin: initial?.origin ?? "",
            destination: initial?.destination ?? "",
            rating: initial?.rating ?? 0,
            rating_count: initial?.rating_count ?? 0,
            number_of_reviews: initial?.number_of_reviews ?? 0,
            main_image_url: initial?.main_image_url ?? "",
            gallery_images: initial?.gallery_images ?? [],
            facilities: initial?.facilities ?? [],
            required_items: initial?.required_items ?? [],
            latitude: initial?.latitude,
            longitude: initial?.longitude,
            enabled: initial?.enabled ?? true,
            destination_id: initial?.destination_id ?? undefined,
            category: initial?.category ?? "",
            price: initial?.price ?? undefined,
            tour_category: initial?.tour_category ?? undefined,
            // این دو فیلد جدید اضافه شدند
            button_link: initial?.button_link ?? "",
            button_name: initial?.button_name ?? "",
        };

        const initialFormValues: Partial<CreateTourDto & UpdateTourDto> = {
            ...init,
            start_date: init.start_date,
        };

        form.setFieldsValue(initialFormValues);

        const mainUrl = init.main_image_url || "";
        setFileListMain(
            mainUrl
                ? [{ uid: "main", name: mainUrl.split("/").pop() || "cover", status: "done", url: mainUrl }]
                : []
        );

        const gallery = Array.isArray(init.gallery_images) ? init.gallery_images : [];
        setFileListGallery(
            gallery.map((u, i) => ({
                uid: `g-${i}`,
                name: String(u).split("/").pop() || `gallery-${i + 1}`,
                status: "done",
                url: String(u),
            }))
        );
    }, [open, initial, form]);

    const galleryUrlsFromList = (list: UploadFile[]) =>
        list.map((f) => extractUrlFromFile(f)).filter(Boolean);

    const mainUploadProps: UploadProps = {
        accept: "image/*",
        listType: "picture-card",
        fileList: fileListMain,
        maxCount: 1,
        customRequest: async (opts: RcCustomRequestOptions) => {
            const file = opts.file as File;
            try {
                const res = await uploadMut.mutateAsync(file);
                const item: UploadFile = { uid: crypto.randomUUID(), name: res.filename, status: "done", url: res.url };
                setFileListMain([item]);
                form.setFieldValue("main_image_url", res.url);
                opts.onSuccess?.(res, file);
            } catch (err) {
                opts.onError?.(err as Error);
            }
        },
        onRemove: async (file) => {
            const url = extractUrlFromFile(file);
            if (url) {
                try { await removeMut.mutateAsync({ url }); } catch {}
            }
            setFileListMain([]);
            form.setFieldValue("main_image_url", "");
            return true;
        },
        onChange: ({ fileList }: UploadChangeParam<UploadFile>) => {
            setFileListMain(fileList);
            form.setFieldValue("main_image_url", extractUrlFromFile(fileList[0]) || "");
        },
    };

    const galleryUploadProps: UploadProps = {
        accept: "image/*",
        listType: "picture-card",
        multiple: true,
        fileList: fileListGallery,
        customRequest: async (opts: RcCustomRequestOptions) => {
            const file = opts.file as File;
            try {
                const res = await uploadMut.mutateAsync(file);
                const item: UploadFile = { uid: crypto.randomUUID(), name: res.filename, status: "done", url: res.url };
                setFileListGallery((prev) => {
                    const next = [...prev, item];
                    form.setFieldValue("gallery_images", galleryUrlsFromList(next));
                    return next;
                });
                opts.onSuccess?.(res, file);
            } catch (err) {
                opts.onError?.(err as Error);
            }
        },
        onRemove: async (file) => {
            const url = extractUrlFromFile(file);
            if (url) {
                try { await removeMut.mutateAsync({ url }); } catch {}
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
    };

    const onSubmit = async () => {
        try {
            const vals = await form.validateFields();
            const payload: CreateTourDto | UpdateTourDto = {
                ...vals,
                start_date: vals.start_date ?? undefined,
            };

            if (initial?.id) {
                await updateMut.mutateAsync({ id: initial.id!, body: payload as UpdateTourDto });
                toastSuccess("تور با موفقيت ويرايش شد")
            } else {
                await createMut.mutateAsync(payload as CreateTourDto);
                toastSuccess("تور با موفقيت ايجاد شد")
            }
            onSaved?.();
            onClose();
        } catch {
        }
    };

    const submitting = createMut.isPending || updateMut.isPending;

    return (
        <Modal
            className="full-modal"
            open={open}
            onCancel={onClose}
            title={initial?.id ? "ویرایش تور" : "ایجاد تور جدید"}
            centered
            destroyOnHidden
            footer={
                <div className="flex gap-3">
                    <Button onClick={onClose}>انصراف</Button>
                    <Button type="primary" loading={submitting} onClick={onSubmit}>ذخیره</Button>
                </div>
            }
        >
            <Form
                form={form}
                layout="vertical"
                initialValues={{ enabled: true }}
            >
                <Form.Item name="title" label="عنوان" rules={[{ required: true, message: "عنوان را وارد کنید" }]}>
                    <Input placeholder="مثلاً: تور مصر؛ جادوی نیل و شکوه تاریخ" />
                </Form.Item>

                <Form.Item
                    name="description"
                    label="توضیحات"
                    rules={[{ required: true, message: "توضیحات را وارد کنید" }]}
                >
                    <Input.TextArea rows={4} placeholder="توضیح کوتاه درباره تور…" />
                </Form.Item>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <Form.Item name="origin" label="مبدا">
                        <Input placeholder="مثلاً: تهران" />
                    </Form.Item>
                    <Form.Item name="destination" label="مقصد">
                        <Input placeholder="مثلاً: قاهره، اسوان، الاقصر" />
                    </Form.Item>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <Form.Item
                        name="start_date"
                        label="تاریخ شروع"
                        rules={[{ required: true, message: "تاریخ شروع را انتخاب کنید" }]}
                    >
                        <PersianDateTimePicker />
                    </Form.Item>
                    <Form.Item name="enabled" label="فعال؟" valuePropName="checked">
                        <Switch />
                    </Form.Item>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <Form.Item
                        name="duration_days"
                        label="تعداد روز"
                        rules={[{ required: true, message: "تعداد روز را وارد کنید" }]}
                    >
                        <InputNumber className="w-full" min={0} />
                    </Form.Item>
                    <Form.Item
                        name="duration_nights"
                        label="تعداد شب"
                        rules={[{ required: true, message: "تعداد شب را وارد کنید" }]}
                    >
                        <InputNumber className="w-full" min={0} />
                    </Form.Item>
                    <Form.Item name="group_size" label="اندازه گروه">
                        <InputNumber className="w-full" min={1} />
                    </Form.Item>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <Form.Item
                        name="category"
                        label="دسته‌بندی (نمایشی)"
                        rules={[{ required: true, message: "دسته‌بندی را انتخاب کنید" }]}
                    >
                        <Select
                            placeholder="انتخاب دسته‌بندی"
                            options={CATEGORY_LABELS.map((l) => ({ value: l, label: l }))}
                        />
                    </Form.Item>

                    <Form.Item
                        name="tour_category"
                        label="نوع تور (API)"
                        rules={[{ required: true, message: "نوع تور را انتخاب کنید" }]}
                    >
                        <Select
                            placeholder="انتخاب نوع تور"
                            options={TOUR_CATEGORY_OPTIONS}
                        />
                    </Form.Item>
                </div>

                <Form.Item name="destination_id" label="انتخاب مقصد (برای اتصال)">
                    <Select
                        showSearch
                        allowClear
                        placeholder="مقصد را انتخاب کنید"
                        options={destinationOptions}
                        filterOption={(input, opt) => (opt?.label as string).includes(input)}
                    />
                </Form.Item>

                <Form.Item name="price" label="قیمت (تومان)">
                    <InputNumber className="w-full" min={0} step={1000} />
                </Form.Item>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <Form.Item name="transport" label="حمل‌ونقل (نمایشی)">
                        <Input placeholder="مثلاً: پرواز + اتوبوس" />
                    </Form.Item>
                    <Form.Item name="transportation" label="حمل‌ونقل (جزئی)">
                        <Input placeholder="مثلاً: هواپیما رفت‌وبرگشت، اتوبوس محلی" />
                    </Form.Item>
                </div>

                <Form.Item name="settlement" label="اقامت">
                    <Input placeholder="مثلاً: هتل ۵ ستاره + کشتی کروز" />
                </Form.Item>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <Form.Item name="difficulty" label="سختی (نمایشی)">
                        <Input placeholder="مثلاً: 2/5" />
                    </Form.Item>
                    <Form.Item name="difficulty_level" label="سطح سختی">
                        <Input placeholder="مثلاً: آسان" />
                    </Form.Item>
                </div>

                <Form.Item name="difficulty_description" label="توضیح سختی">
                    <Input placeholder="مثلاً: مناسب برای عموم…" />
                </Form.Item>

                {/* فیلدهای جدید دکمه */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <Form.Item name="button_name" label="متن دکمه">
                        <Input placeholder="مثلاً: ثبت نام / اطلاعات بیشتر" />
                    </Form.Item>
                    <Form.Item name="button_link" label="لینک دکمه">
                        <Input placeholder="مثلاً: https://example.com" />
                    </Form.Item>
                </div>

                {/* آپلودها */}
                <Form.Item label="تصویر اصلی" required>
                    <Upload {...mainUploadProps}>
                        {fileListMain.length >= 1 ? null : (
                            <div>
                                <PlusOutlined />
                                <div style={{ marginTop: 8 }}>آپلود</div>
                            </div>
                        )}
                    </Upload>
                </Form.Item>

                {/* main_image_url به صورت پنهان ولی اجباری */}
                <Form.Item
                    name="main_image_url"
                    rules={[{ required: true, message: "تصویر اصلی را بارگذاری کنید" }]}
                    style={{ display: "none" }}
                >
                    <Input type="hidden" />
                </Form.Item>

                <Form.Item label="گالری تصاویر">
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <Form.Item name="latitude" label="Latitude">
                        <InputNumber className="w-full" step={0.0001} />
                    </Form.Item>
                    <Form.Item name="longitude" label="Longitude">
                        <InputNumber className="w-full" step={0.0001} />
                    </Form.Item>
                </div>

                <Form.Item name="facilities" label="امکانات (Tags)">
                    <Select mode="tags" tokenSeparators={[","]} placeholder="مثلاً: راهنمای محلی، پارکینگ" />
                </Form.Item>

                <Form.Item name="required_items" label="لوازم موردنیاز (Tags)">
                    <Select mode="tags" tokenSeparators={[","]} placeholder="مثلاً: کفش کوهنوردی، لباس گرم" />
                </Form.Item>
            </Form>
        </Modal>
    );
}
