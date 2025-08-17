"use client";

import {  FaPhoneAlt, FaEnvelope } from "react-icons/fa";

export default function HeadOffice() {
    return (
        <section className="mx-auto max-w-7xl px-4 py-20">
            <div className="grid gap-10 md:grid-cols-2 md:gap-16">
                <div className="flex flex-col justify-between">
                    <div>
                        <h2 className="mb-4 text-right font-modam text-2xl font-bold">
                            راه ارتباطی ما
                        </h2>

                        {/*<p className="mb-8 leading-8 text-gray-700">*/}
                        {/*    در این تور، هر روز با یک برنامه دقیق و از پیش‌طراحی‌شده همراه*/}
                        {/*    خواهی بود؛ برنامه‌ای که با دقت و توجه به جزئیات چیده شده تا هم فرصت*/}
                        {/*</p>*/}
                    </div>

                    <div
                        className="grid gap-6 grid-cols-2 sm:grid-cols-2 text-center">
                        {/*<div className="flex flex-col items-center gap-2">*/}
                        {/*    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-main-blue/10 text-main-blue"><FaMapMarkerAlt size={20} /></span>*/}
                        {/*    <h4 className="font-bold">کد پستی</h4>*/}
                        {/*    <p className="text-sm text-gray-600">1234-4212-56789-0880</p>*/}
                        {/*</div>*/}

                        <div className="flex flex-col items-center gap-2">
                            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-main-blue/10 text-main-blue"><FaEnvelope size={20} /></span>
                            <h4 className="font-bold">ایمیل</h4>
                            <p className="text-sm text-gray-600">support@naboz.com</p>
                        </div>

                        <div className="flex flex-col items-center gap-2">
                            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-main-blue/10 text-main-blue"><FaPhoneAlt size={20} /></span>
                            <h4 className="font-bold">تلفن پشتیبانی</h4>
                            <p className="text-sm text-gray-600 ltr:text-left">021-4422-1111</p>
                        </div>
                    </div>
                </div>
                {/*<div className="overflow-hidden rounded-xl shadow">*/}
                {/*    <iframe*/}
                {/*        title="Tourilo HQ"*/}
                {/*        src="https://maps.google.com/maps?q=tehran%20iran&t=&z=13&ie=UTF8&iwloc=&output=embed"*/}
                {/*        className="h-72 w-full border-0"*/}
                {/*        loading="lazy"*/}
                {/*    />*/}
                {/*</div>*/}
            </div>
        </section>
    );
}
