// src/app/dashboard/user/profile/page.tsx
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
    Button,
    Form,
    Input,
    Select,
    Avatar,
    message,
    Tooltip,
    Typography,
} from "antd";
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm } from "react-hook-form";
import * as yup from "yup";
import { MdOutlinePassword } from "react-icons/md";
import { IoChevronBackOutline } from "react-icons/io5";
import { DeleteOutlined, CameraOutlined } from "@ant-design/icons";
import ChangePasswordModal from "@/components/dashboard/user/profile/ChangePasswordModal";
import { toastSuccess, toastError } from "@/utils/toast";
import { useAuthStore } from "@/store/authStore";
import { useUpdateProfile } from "@/hooks/users/useUser";
import { useUploadMedia, useRemoveMedia } from "@/hooks/media/useMedia";
import type { UpdateUserPayload} from "@/types/types";
import {MediaRemoveRequest} from "@/types/types";
import dynamic from "next/dynamic";
const PersianDatePicker = dynamic(() => import("@/components/common/PersianDatePicker"), { ssr: false });
/* ---------- انواع فرم ---------- */
interface ProfileForm {
    first_name: string;
    last_name: string;
    gender: "male" | "female";
    birthday: string | null;
}

/* ---------- اسکیما ---------- */
const schema: yup.ObjectSchema<ProfileForm> = yup
    .object({
        first_name: yup.string().required("نام الزامی است"),
        last_name: yup.string().required("نام خانوادگی الزامی است"),
        gender: yup.mixed<ProfileForm["gender"]>().oneOf(["male", "female"]).required("جنسیت الزامی است"),
        birthday: yup.string().nullable().required("تاریخ تولد الزامی است"),
    })
    .required();

export default function ProfilePage() {
    const [openChangePass, setOpenChangePass] = useState(false);
    const [editEmail, setEditEmail] = useState(false);
    const { user } = useAuthStore();

    // ایمیل جداگانه مدیریت می‌شود
    const [emailVal, setEmailVal] = useState<string>("");

    // آپدیت پروفایل
    const updateProfileMutation = useUpdateProfile(); // فرم اصلی + تصویر
    const updateEmailMutation = useUpdateProfile();   // ایمیل

    // مدیا
    const uploadMediaMutation = useUploadMedia();
    const removeMediaMutation = useRemoveMedia();
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<ProfileForm>({
        resolver: yupResolver(schema),
        defaultValues: {
            first_name: "",
            last_name: "",
            gender: "male",
            birthday: null,
        },
    });

    useEffect(() => {
        if (!user) return;
        reset({
            first_name: user.first_name ?? "",
            last_name: user.last_name ?? "",
            gender: user.gender === "male" || user.gender === "female" ? user.gender : "male",
            birthday: user.birthday ?? null,
        });
        setEmailVal(user.email ?? "");
    }, [user, reset]);

    /* ---------- ذخیره فرم پروفایل (غیراز ایمیل) ---------- */
    const onSubmit = async (data: ProfileForm) => {
        const payload: UpdateUserPayload = {
            first_name: data.first_name?.trim() || null,
            last_name: data.last_name?.trim() || null,
            gender: data.gender,
            birthday: data.birthday ?? null,
            email: "", // ایمیل جداگانه آپدیت می‌شود
        };

        try {
            await updateProfileMutation.mutateAsync(payload);
            toastSuccess("اطلاعات با موفقیت ذخیره شد");
        } catch {
            toastError("ذخیره اطلاعات با خطا مواجه شد");
        }
    };

    /* ---------- ذخیره ایمیل (جداگانه) ---------- */
    const saveEmail = async () => {
        const email = emailVal.trim();
        if (!email) return toastError("ایمیل را وارد کنید");
        if (!/^\S+@\S+\.\S+$/.test(email)) return toastError("فرمت ایمیل صحیح نیست");

        try {
            await updateEmailMutation.mutateAsync({ email });
            toastSuccess("ایمیل با موفقیت به‌روزرسانی شد");
            setEditEmail(false);
        } catch {
            toastError("به‌روزرسانی ایمیل با خطا مواجه شد");
        }
    };

    /* ---------- منطق تصویر پروفایل (داخل فرم) ---------- */
    const isMediaBusy = uploadMediaMutation.isPending || removeMediaMutation.isPending || updateProfileMutation.isPending;

    const onPickImage = () => fileInputRef.current?.click();

    const onFileChange: React.ChangeEventHandler<HTMLInputElement> = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // چک ساده
        if (!file.type.startsWith("image/")) {
            message.error("فایل انتخاب‌شده تصویر نیست.");
            return;
        }
        if (file.size > 3 * 1024 * 1024) {
            message.error("حجم تصویر باید کمتر از ۳ مگابایت باشد.");
            return;
        }

        try {
            // 1) آپلود مدیا
            const uploadRes = await uploadMediaMutation.mutateAsync(file);
            const url = uploadRes?.url
            if (!url) {
                toastError("URL تصویر در پاسخ آپلود یافت نشد.");
                return;
            }

            const oldUrl = user?.profile_image ?? null;

            await updateProfileMutation.mutateAsync({ profile_image: url });
            toastSuccess("عکس پروفایل به‌روزرسانی شد");
            if (oldUrl) {
                try {
                    await removeMediaMutation.mutateAsync({ url: oldUrl } as MediaRemoveRequest);
                } catch {
                }
            }
        } catch{
            toastError( "آپلود تصویر با خطا مواجه شد.");
        } finally {
            if (fileInputRef.current) fileInputRef.current.value = "";
        }
    };

    const onRemoveImage = async (e: React.MouseEvent) => {
        e.stopPropagation(); // نذار کلیک حذف باعث باز شدن انتخاب فایل شود
        const url = user?.profile_image ?? null;
        if (!url) {
            message.info("عکسی برای حذف وجود ندارد.");
            return;
        }

        try {
            await removeMediaMutation.mutateAsync({ url } as MediaRemoveRequest);
            await updateProfileMutation.mutateAsync({ profile_image: null });
            toastSuccess("عکس پروفایل حذف شد");
        } catch{
            toastError( "حذف عکس پروفایل با خطا مواجه شد.");
        }
    };

    // حرف اول نام/نام‌کاربری برای آواتار بدون تصویر
    const avatarFallback = useMemo(
        () => (user?.first_name?.[0] || user?.username?.[0] || "").toUpperCase(),
        [user?.first_name, user?.username]
    );

    return (
        <div className="space-y-5">
            {/* ایمیل / موبایل */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {/* کارت ایمیل */}
                <div className="rounded-2xl border border-gray-200 p-4 shadow-sm">
                    <div className="mb-2 flex items-center justify-between text-sm font-bold">
                        <span>ایمیل</span>
                        {!editEmail ? (
                            <button className="cursor-pointer text-main-blue" onClick={() => setEditEmail(true)}>
                                ویرایش
                            </button>
                        ) : (
                            <div className="flex items-center gap-2">
                                <Button
                                    size="small"
                                    type="primary"
                                    loading={updateEmailMutation.isPending}
                                    onClick={saveEmail}
                                >
                                    ذخیره
                                </Button>
                                <Button
                                    size="small"
                                    onClick={() => {
                                        setEditEmail(false);
                                        setEmailVal(user?.email ?? "");
                                    }}
                                >
                                    لغو
                                </Button>
                            </div>
                        )}
                    </div>

                    {!editEmail ? (
                        <p className="text-center font-semibold">{user?.email ?? "———"}</p>
                    ) : (
                        <Input
                            value={emailVal}
                            onChange={(e) => setEmailVal(e.target.value)}
                            placeholder="example@mail.com"
                        />
                    )}
                </div>

                {/* کارت موبایل (غیرفعال) */}
                <div className="rounded-2xl border border-gray-200 p-4 shadow-sm">
                    <div className="mb-2 flex items-center justify-between text-sm font-bold">
                        <span>شماره موبایل</span>
                        <span className="cursor-not-allowed text-gray-400">ویرایش</span>
                    </div>
                    <p className="text-center font-semibold">{user?.username ?? "———"}</p>
                </div>
            </div>

            {/* فرم اطلاعات + عکس پروفایل درون فرم */}
            <Form
                layout="vertical"
                onFinish={handleSubmit(onSubmit)}
                className="!rounded-2xl !border !border-gray-200 !p-6 !shadow-sm"
            >
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {/* ✅ فیلد عکس پروفایل داخل فرم (اسلیت: بصری/اکشن‌ها) */}
                    <div className="md:col-span-2">
                        <Form.Item label="عکس پروفایل">
                            <div
                                className="group relative inline-block cursor-pointer"
                                onClick={onPickImage}
                                aria-label="انتخاب تصویر"
                            >
                                <Avatar
                                    size={96}
                                    src={user?.profile_image ?? undefined}
                                    style={{ border: "1px solid #eee" }}
                                >
                                    {!user?.profile_image ? avatarFallback : null}
                                </Avatar>

                                {/* دکمه انتخاب تصویر - نمایان در hover وقتی تصویر نداریم هم آیکن دوربین */}
                                {!user?.profile_image ? (
                                    <div className="absolute inset-0 flex items-center justify-center rounded-full opacity-0 transition group-hover:opacity-100">
                                        <div className="rounded-full bg-black/50 p-2">
                                            <CameraOutlined className="text-white text-base" />
                                        </div>
                                    </div>
                                ) : (
                                    // وقتی تصویر داریم، دکمه حذف در hover
                                    <Tooltip title="حذف تصویر">
                                        <button
                                            type="button"
                                            onClick={onRemoveImage}
                                            className="cursor-pointer absolute -right-2 -top-2 hidden rounded-full bg-red-500 p-1 text-white shadow-md transition group-hover:block"
                                            aria-label="حذف تصویر"
                                        >
                                            <DeleteOutlined />
                                        </button>
                                    </Tooltip>
                                )}

                                {/* ورودی فایل پنهان */}
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/*"
                                    hidden
                                    onChange={onFileChange}
                                />
                            </div>

                            {/* توضیح و وضعیت */}
                            <div className="mt-2 flex items-center gap-3 text-xs text-gray-500">
                                <span>فرمت‌های مجاز: JPG/PNG • حداکثر ۳ مگابایت.</span>
                                {isMediaBusy && (
                                    <Typography.Text type="secondary">در حال پردازش تصویر…</Typography.Text>
                                )}
                            </div>
                        </Form.Item>
                    </div>

                    <div>
                        <Form.Item
                            label="نام"
                            validateStatus={errors.first_name ? "error" : ""}
                            help={errors.first_name?.message}
                        >
                            <Controller
                                name="first_name"
                                control={control}
                                render={({ field }) => <Input size="large" {...field} />}
                            />
                        </Form.Item>
                    </div>

                    <div>
                        <Form.Item
                            label="نام خانوادگی"
                            validateStatus={errors.last_name ? "error" : ""}
                            help={errors.last_name?.message}
                        >
                            <Controller
                                name="last_name"
                                control={control}
                                render={({ field }) => <Input size="large" {...field} />}
                            />
                        </Form.Item>
                    </div>

                    <div>
                        <Form.Item
                            label="جنسیت"
                            validateStatus={errors.gender ? "error" : ""}
                            help={errors.gender?.message}
                        >
                            <Controller
                                name="gender"
                                control={control}
                                render={({ field }) => (
                                    <Select
                                        {...field}
                                        size="large"
                                        options={[
                                            { value: "male", label: "مرد" },
                                            { value: "female", label: "زن" },
                                        ]}
                                    />
                                )}
                            />
                        </Form.Item>
                    </div>

                    <div>
                        <Form.Item
                            label="تاریخ تولد"
                            validateStatus={errors.birthday ? "error" : ""}
                            help={errors.birthday?.message}
                        >
                            <Controller
                                name="birthday"
                                control={control}
                                rules={{ required: true }}
                                render={({ field: { onChange, value } }) => (
                                    <PersianDatePicker
                                        value={value}                    // رشته "YYYY-MM-DD" یا null
                                        onChange={(iso) => onChange(iso)}// مستقیم به همان رشته تبدیل می‌شود
                                    />
                                )}
                            />
                        </Form.Item>
                    </div>

                    <div>
                        <Button
                            type="primary"
                            htmlType="submit"
                            loading={isSubmitting || updateProfileMutation.isPending}
                            className="w-32"
                        >
                            ذخیره
                        </Button>
                    </div>
                </div>
            </Form>

            {/* تغییر رمز عبور */}
            <button
                onClick={() => setOpenChangePass(true)}
                className="cursor-pointer mt-4 flex w-full cursor-pointer items-center justify-between rounded-2xl border border-gray-200 px-5 py-3 shadow-sm"
            >
                <div className="flex items-center gap-4">
                    <MdOutlinePassword className="text-main-orange text-xl" />
                    <span className="text-[0.9rem] font-bold">ویرایش کلمه عبور</span>
                </div>
                <div>
                    <IoChevronBackOutline className="text-main-blue text-2xl" />
                </div>
            </button>

            <ChangePasswordModal open={openChangePass} onClose={() => setOpenChangePass(false)} />
        </div>
    );
}
