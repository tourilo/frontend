// src/app/dashboard/user/profile/page.tsx
"use client";

import { useEffect, useState } from "react";
import { Button, Form, Input, Select } from "antd";
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm } from "react-hook-form";
import * as yup from "yup";
import { MdOutlinePassword } from "react-icons/md";
import { IoChevronBackOutline } from "react-icons/io5";

import JalaliDatePicker from "@/components/common/JalaliDatePicker";
import ChangePasswordModal from "@/components/dashboard/user/profile/ChangePasswordModal";
import { toastSuccess, toastError } from "@/utils/toast";
import { useAuthStore } from "@/store/authStore";
import { useUpdateProfile } from "@/hooks/users/useUser";
import { UpdateUserPayload } from "@/types/types";

/* ---------- انواع فرم ---------- */
interface ProfileForm {
    first_name: string;
    last_name: string;
    gender: "male" | "female";
    birthday: string | null; // yyyy-MM-dd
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

    const updateProfileMutation = useUpdateProfile(); // فرم اصلی
    const updateEmailMutation = useUpdateProfile();   // ایمیل

    const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<ProfileForm>({
        resolver: yupResolver(schema),
        // defaultValues اولیه خنثی؛ بعد از آماده‌شدن user با useEffect مقداردهی می‌کنیم
        defaultValues: {
            first_name: "",
            last_name: "",
            gender: "male",
            birthday: null,
        },
    });

    // وقتی user از استور لود شد/تغییر کرد، فرم را با مقادیر درست پر کن
    useEffect(() => {
        if (!user) return;
        reset({
            first_name: user.first_name ?? "",
            last_name: user.last_name ?? "",
            // gender از بک‌اند به صورت "male"/"female" می‌آید و همان را ست می‌کنیم
            gender: (user.gender === "male" || user.gender === "female") ? user.gender : "male",
            // بک: "YYYY-MM-DD" — همان رشته را می‌ریزیم داخل فرم
            birthday: user.birthday ?? null,
        });
        setEmailVal(user.email ?? "");
    }, [user, reset]);

    /* ---------- ذخیره فرم پروفایل (غیراز ایمیل) ---------- */
    const onSubmit = async (data: ProfileForm) => {
        const payload: UpdateUserPayload = {
            first_name: data.first_name?.trim() || null,
            last_name: data.last_name?.trim() || null,
            gender: data.gender,          // ← رشته‌ای: "male" | "female"
            birthday: data.birthday ?? null, // ← رشته YYYY-MM-DD
            email: "", // ایمیل جداگانه آپدیت می‌شود
        };

        try {
            await updateProfileMutation.mutateAsync(payload);
            toastSuccess("اطلاعات با موفقیت ذخیره شد");
        } catch {
            toastError("ذخیره اطلاعات با خطا مواجه شد");
        }
    };

    /* ---------- ذخیره ایمیل (کاملاً جداگانه) ---------- */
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

    return (
        <div className="space-y-5">
            {/* ایمیل / موبایل */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {/* کارت ایمیل */}
                <div className="rounded-2xl border border-gray-200 p-4 shadow-sm">
                    <div className="mb-2 flex items-center justify-between text-sm font-bold">
                        <span>ایمیل</span>
                        {!editEmail ? (
                            <button className="text-main-blue" onClick={() => setEditEmail(true)}>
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

            {/* فرم اطلاعات */}
            <Form
                layout="vertical"
                onFinish={handleSubmit(onSubmit)}
                className="!rounded-2xl !border !border-gray-200 !p-6 !shadow-sm"
            >
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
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
                                    <JalaliDatePicker
                                        value={value}
                                        onChange={(iso) => onChange(iso ? iso.slice(0, 10) : null)}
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
                className="mt-4 flex w-full cursor-pointer items-center justify-between rounded-2xl border border-gray-200 px-5 py-3 shadow-sm"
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
