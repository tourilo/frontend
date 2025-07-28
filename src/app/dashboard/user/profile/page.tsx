"use client";

import {useState} from "react";
import {Button, Form, Input, Select} from "antd";
import {yupResolver} from "@hookform/resolvers/yup";
import {Controller, useForm} from "react-hook-form";
import * as yup from "yup";
import dayjs from "dayjs";
import jalaliday from "jalaliday";
import {MdOutlinePassword} from "react-icons/md";
import {IoChevronBackOutline} from "react-icons/io5";
import {toastSuccess} from "@/utils/toast";
import JalaliDatePicker from "@/components/common/JalaliDatePicker";
import ChangePasswordModal from "@/components/dashboard/user/profile/ChangePasswordModal";

dayjs.extend(jalaliday);


interface ProfileForm {
    first_name: string;
    last_name: string;
    gender: "male" | "female";
    birthday: dayjs.Dayjs | null;
}

const schema: yup.ObjectSchema<ProfileForm> = yup.object({
    first_name: yup.string().required("نام الزامی است"),
    last_name: yup.string().required("نام خانوادگی الزامی است"),
    gender: yup
            .mixed<ProfileForm["gender"]>()
            .oneOf(["male", "female"])
            .required("جنسیت الزامی است"),
    birthday: yup
            .mixed<dayjs.Dayjs>()
            .required("تاریخ تولد الزامی است"),
    })
    .required();

export default function ProfilePage() {
    const [openChangePass, setOpenChangePass] = useState(false);
    const [editEmail, setEditEmail] = useState(false);
    // const [editMobile] = useState(false);

    const {
        control,
        handleSubmit,
        formState: {errors, isSubmitting},
    } = useForm<ProfileForm>({
        resolver: yupResolver(schema),
        defaultValues: {
            first_name: "محمد",
            last_name: "اکبری",
            gender: "male",
            birthday: dayjs().calendar("jalali"),
        },
    });

    const onSubmit = async (data: ProfileForm) => {
        console.log(data);
        toastSuccess("اطلاعات با موفقیت ذخیره شد");
    };

    return (
        <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-gray-200 p-4 shadow-sm">
                    <div className="mb-2 flex items-center justify-between text-sm font-bold">
                        <span>ایمیل</span>
                        <button
                            className="text-main-blue"
                            onClick={() => setEditEmail((p) => !p)}
                        >
                            {editEmail ? "لغو" : "ویرایش"}
                        </button>
                    </div>

                    {editEmail ? (
                        <Input defaultValue="example.1382@gmail.com"/>
                    ) : (
                        <p className="text-center font-semibold">example.1382@gmail.com</p>
                    )}
                </div>

                <div className="rounded-2xl border border-gray-200 p-4 shadow-sm">
                    <div className="mb-2 flex items-center justify-between text-sm font-bold">
                        <span>شماره موبایل</span>
                        <span className="cursor-not-allowed text-gray-400">ویرایش</span>
                    </div>
                    <p className="text-center font-semibold">09121155055</p>
                </div>
            </div>

            <Form
                layout="vertical"
                onFinish={handleSubmit(onSubmit)}
                className="!rounded-2xl !border !border-gray-200 !p-6 !shadow-sm"
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <Form.Item
                            label="نام"
                            validateStatus={errors.first_name ? "error" : ""}
                            help={errors.first_name?.message}
                        >
                            <Controller
                                name="first_name"
                                control={control}
                                render={({field}) => <Input size="large" {...field} />}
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
                                render={({field}) => <Input size="large" {...field} />}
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
                                render={({field}) => (
                                    <Select {...field} size="large" options={[
                                        {value: "male", label: "مرد"},
                                        {value: "female", label: "زن"},
                                    ]}/>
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
                                        onChange={onChange}
                                    />
                                )}
                            />
                        </Form.Item>
                    </div>

                    <div>
                        <Button
                            type="primary"
                            htmlType="submit"
                            loading={isSubmitting}
                            className="w-32"
                        >
                            ذخیره
                        </Button>
                    </div>
                </div>
            </Form>
            <button onClick={()=>setOpenChangePass(true)} className="cursor-pointer w-full mt-4 flex items-center justify-between rounded-2xl border border-gray-200 px-5 py-3 shadow-sm">
                <div className="flex gap-4 items-center">
                    <MdOutlinePassword className='text-main-orange text-xl'/>
                    <span className="text-[0.9rem] font-bold">ویرایش کلمه عبور</span>
                </div>
                <div>
                    <IoChevronBackOutline className='text-main-blue text-2xl'/>
                </div>
            </button>
            <ChangePasswordModal open={openChangePass} onClose={() => setOpenChangePass(false)} />
        </div>
    );
}
