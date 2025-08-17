// src/components/dashboard/manager/admins/AdminModal.tsx
"use client";

import React, { useEffect, useMemo } from "react";
import { Modal, Input, Button } from "antd";
import { Controller, useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useCreateAdmin, useUpdateAdmin } from "@/hooks/admin/useAdmin";
import type { UpdateAdminPayload } from "@/types/types"; // اگر این تایپ در این مسیر نیست، از "@/api/users/userService" ایمپورت کن.

type Admin = {
    id?: string;
    username: string;
    first_name?: string | null;
    last_name?: string | null;
};

interface Props {
    open: boolean;
    onClose: () => void;
    initialData: Admin | null;
    onSuccess?: () => void;
    onError?: (message?: string) => void;
}

/** فقط این الگو مجاز است: 09xxxxxxxxx */
const iranMobileStrict = /^09\d{9}$/;

/** در حالت ادیت پسورد اختیاری است */
type FormValues = {
    username: string;
    password?: string;
};

export default function AdminModal({ open, onClose, initialData, onSuccess }: Props) {
    const isEdit = useMemo(() => Boolean(initialData?.id), [initialData]);

    const schema: yup.ObjectSchema<FormValues> = yup.object({
        username: yup
            .string()
            .required("نام کاربری (شماره موبایل) الزامی است")
            .matches(iranMobileStrict, "شماره موبایل باید دقیقاً به شکل 09xxxxxxxxx باشد."),
        password: isEdit
            ? yup
                .string()
                .trim()
                .test("len", "رمز عبور باید حداقل ۸ کاراکتر باشد", (v) => !v || v.length >= 8)
                .optional()
            : yup
                .string()
                .required("رمز عبور الزامی است")
                .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد"),
    }) as yup.ObjectSchema<FormValues>;

    const {
        control,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<FormValues>({
        resolver: yupResolver(schema),
        defaultValues: {
            username: initialData?.username ?? "",
            password: "",
        },
        mode: "onSubmit",
    });

    useEffect(() => {
        if (open) {
            reset({
                username: initialData?.username ?? "",
                password: "",
            });
        }
    }, [open, initialData, reset]);

    const createMutation = useCreateAdmin();
    const updateMutation = useUpdateAdmin();

    const onSubmit = async (values: FormValues) => {
        try {
            const username = values.username.trim();

            if (isEdit && initialData?.id) {
                const payload: UpdateAdminPayload = { admin_id: initialData.id, username };
                if (values.password) payload.password = values.password;

                await updateMutation.mutateAsync(payload);
            } else {
                // در حالت ساخت، yup تضمین می‌کند password وجود دارد و ≥۸ کاراکتر است
                await createMutation.mutateAsync({ username, password: values.password! });
            }

            onSuccess?.();
            reset({ username: "", password: "" });
        } catch {
            // می‌تونی اینجا onError?.(message) هم صدا بزنی
        }
    };

    const loading = createMutation.isPending || updateMutation.isPending || isSubmitting;

    return (
        <Modal
            open={open}
            onCancel={() => {
                reset({ username: "", password: "" });
                onClose();
            }}
            title={isEdit ? "ویرایش ادمین" : "ایجاد ادمین جدید"}
            footer={
                <div className="flex gap-2 justify-end">
                    <Button
                        onClick={() => {
                            reset({ username: "", password: "" });
                            onClose();
                        }}
                    >
                        انصراف
                    </Button>
                    <Button type="primary" loading={loading} onClick={handleSubmit(onSubmit)}>
                        {isEdit ? "ذخیره تغییرات" : "ایجاد ادمین"}
                    </Button>
                </div>
            }
            destroyOnClose
        >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" dir="rtl">
                <div>
                    <label className="block mb-1 font-medium">نام کاربری (شماره موبایل)</label>
                    <Controller
                        disabled={Boolean(initialData?.username)}
                        control={control}
                        name="username"
                        render={({ field }) => (
                            <Input {...field} placeholder="مثلاً 09123456789" inputMode="numeric" maxLength={11} />
                        )}
                    />
                    {errors.username && <div className="text-red-500 text-xs mt-1">{errors.username.message}</div>}
                </div>

                <div>
                    <label className="block mb-1 font-medium">رمز عبور</label>
                    <Controller
                        control={control}
                        name="password"
                        render={({ field }) => (
                            <Input.Password
                                {...field}
                                placeholder={isEdit ? "برای تغییر وارد کنید (اختیاری)" : "حداقل ۸ کاراکتر"}
                            />
                        )}
                    />
                    {errors.password && <div className="text-red-500 text-xs mt-1">{errors.password.message}</div>}
                </div>

                {/* ارسال با Enter */}
                <button type="submit" className="hidden" />
            </form>
        </Modal>
    );
}
