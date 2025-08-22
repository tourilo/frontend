// src/app/dashboard/manager/tours/page.tsx
"use client";

import {useState} from "react";
import {Button, Card, Dropdown, Empty, Input, Pagination, Skeleton} from "antd";
import {DeleteOutlined, EditOutlined, EllipsisOutlined, EyeOutlined, PlusOutlined,} from "@ant-design/icons";
import ConfirmModal from "@/components/common/ConfirmModal";
import TourModal from "@/components/dashboard/manager/tours/TourModal";
import TourViewModal from "@/components/dashboard/manager/tours/TourViewModal";
import {useDeleteTour, useTours} from "@/hooks/tours/useTours";
import type {Tour} from "@/types/types";
import {toastError, toastSuccess} from "@/utils/toast";
import {PagedResponse} from "@/types/types";

// const TOUR_CATEGORY_LABEL: Record<string, string> = {
//     economic: "اقتصادی",
//     popular: "محبوب‌ترین",
//     event: "ایونت",
// };

export default function ToursManagerPage() {
    const [query, setQuery] = useState("");
    const [page, setPage] = useState(1);
    // برای یکسان شدن با صفحه «مدیریت مقاصد»
    const pageSize = 6;

    const {data, isLoading, refetch} = useTours({
        title: query || undefined,
        page,
        page_size: pageSize,
    });

    const paged = data as PagedResponse<Tour> | undefined;
    const items: Tour[] = paged?.content ?? [];
    const total = paged?.pageable?.total_items ?? 0;

    // modal states
    const [openEditor, setOpenEditor] = useState(false);
    const [editInitial, setEditInitial] =
        useState<Partial<Tour> & { id?: string } | null>(null);

    const [openViewer, setOpenViewer] = useState(false);
    const [viewItem, setViewItem] = useState<Tour | null>(null);

    const [openConfirm, setOpenConfirm] = useState(false);
    const [selectedId, setSelectedId] = useState<string | null>(null);

    // mutations
    const deleteMut = useDeleteTour();

    const handleCreate = () => {
        setEditInitial(null);
        setOpenEditor(true);
    };

    const handleEdit = (t: Tour) => {
        setEditInitial(t);
        setOpenEditor(true);
    };

    const handleView = (t: Tour) => {
        setViewItem(t);
        setOpenViewer(true);
    };

    const handleDelete = (id: string) => {
        setSelectedId(id);
        setOpenConfirm(true);
    };

    const onConfirmOk = async () => {
        if (!selectedId) return;
        try {
            await deleteMut.mutateAsync(selectedId);
            toastSuccess("تور حذف شد");
            setOpenConfirm(false);
            refetch();
        } catch {
            toastError("حذف با خطا مواجه شد");
        }
    };

    return (
        <>
            <section className="space-y-6" dir="rtl">
                <div className="flex items-center justify-between">
                    <h1 className="text-lg font-bold">مدیریت تورها</h1>
                    <Button type="primary" icon={<PlusOutlined/>} onClick={handleCreate}>
                        ایجاد تور جدید
                    </Button>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <Input
                        placeholder="جست‌وجوی عنوان…"
                        allowClear
                        onChange={(e) => {
                            setQuery(e.target.value);
                            setPage(1);
                        }}
                        className="sm:max-w-sm"
                    />
                </div>

                {isLoading ? (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {Array.from({length: 6}).map((_, i) => (
                            <Card
                                key={i}
                                className="rounded-2xl border-gray-200 shadow-sm"
                                bodyStyle={{padding: 16}}
                            >
                                <Skeleton active/>
                            </Card>
                        ))}
                    </div>
                ) : items.length === 0 ? (
                    <Empty description="توری یافت نشد"/>
                ) : (
                    <>
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {items.map((t) => (
                                <Card
                                    key={t.id}
                                    bodyStyle={{padding: "1rem"}}
                                    className="rounded-2xl border-gray-200 shadow-sm"
                                    title={
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <span className="font-bold">{t.title}</span>
                                            </div>

                                            <Dropdown
                                                trigger={["click"]}
                                                placement="bottomLeft"
                                                menu={{
                                                    items: [
                                                        {
                                                            key: "view",
                                                            label: "مشاهده",
                                                            icon: <EyeOutlined/>,
                                                        },
                                                        {
                                                            key: "edit",
                                                            label: "ویرایش",
                                                            icon: <EditOutlined/>,
                                                        },
                                                        {type: "divider" as const},
                                                        {
                                                            key: "delete",
                                                            label: <span className="text-red-600">حذف</span>,
                                                            icon: <DeleteOutlined className="text-red-600"/>,
                                                        },
                                                    ],
                                                    onClick: ({key}) => {
                                                        if (key === "view") handleView(t);
                                                        if (key === "edit") handleEdit(t);
                                                        if (key === "delete") handleDelete(t.id);
                                                    },
                                                }}
                                            >
                                                <Button type="text" icon={<EllipsisOutlined/>}/>
                                            </Dropdown>
                                        </div>
                                    }
                                >
                                    {/* توضیح کوتاه مثل مدیریت مقصد */}
                                    <div className="text-sm text-gray-600 line-clamp-3">
                                        {t.description || "—"}
                                    </div>

                                    {/* اطلاعات خلاصه مثل خط مختصات در مقصد؛ اینجا از مبدا/مقصد و قیمت استفاده می‌کنیم */}
                                    <div className="mt-3 text-xs text-gray-500">
                                        {t.origin || t.destination ? (
                                            <span>{t.origin ? `مبدا: ${t.origin}` : ""}{t.origin && t.destination ? " — " : ""}{t.destination ? `مقصد: ${t.destination}` : ""}</span>
                                        ) : (
                                            "اطلاعات مسیر ثبت نشده"
                                        )}
                                    </div>
                                    <div className="mt-1 text-xs text-gray-500">
                                        {t.price != null ? `قیمت: ${Number(t.price).toLocaleString("fa-IR")} تومان` : "قیمت ثبت نشده"}
                                    </div>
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

            {/* ایجاد/ویرایش */}
            {
                openEditor && (
                    <TourModal
                        open={openEditor}
                        onClose={() => setOpenEditor(false)}
                        initial={editInitial ?? undefined}
                        onSaved={async () => {
                            setOpenEditor(false);
                            await refetch();
                        }}
                    />
                )
            }

            {/* مشاهده */}
            {
                viewItem && (<TourViewModal
                    open={openViewer}
                    onClose={() => setOpenViewer(false)}
                    tour={viewItem ?? undefined}
                />)
            }

            {/* تایید حذف */}
            <ConfirmModal
                open={openConfirm}
                onClose={() => setOpenConfirm(false)}
                onOk={onConfirmOk}
                title="حذف تور"
                content="از حذف این تور مطمئن هستید؟"
            />
        </>
    );
}
