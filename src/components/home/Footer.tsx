// src/components/SiteFooter.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import {
    FaTelegramPlane,
    FaInstagram,
    FaWhatsapp,
    FaTwitter,
} from "react-icons/fa";

export default function SiteFooter() {
    return (
        <footer className="mt-16 bg-[#F8F8F8]">
            <div
                className="
          mx-auto max-w-7xl px-4 py-10
          grid grid-cols-1 gap-8
          sm:grid-cols-2 lg:grid-cols-4
        "
            >
                <div className="space-y-4">
                    <div className="flex items-center gap-2">
                        <Image
                            src="/logo.svg"
                            alt="لوگو"
                            width={100}
                            height={20}
                        />
                    </div>

                    <p className="text-justify text-sm leading-6 text-gray-600">
                        توريلو کمک می‌کنه از بین هزار تا انتخاب، دقیقاً همونی رو بری که
                        بهت میاد. سفر با تو شروع می‌شه.
                    </p>
                </div>

                <div>
                    <h3 className="mb-4 font-bold text-gray-800">دسترسی سریع</h3>
                    <ul className="space-y-3 text-sm text-gray-700">
                        {[
                            ["ثبت نام", "#"],
                            ["مقاصد گردشگری", "#"],
                            ["درباره ما", "#"],
                            ["تماس با ما", "#"],
                            ["قوانین و مقررات", "#"],
                        ].map(([title, href]) => (
                            <li key={title}>
                                <Link href={href} className="hover:text-primary">
                                    {title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* ستون ۳ ــ شبکه‌های اجتماعی */}
                <div>
                    <h3 className="mb-4 font-bold text-gray-800">شبکه‌های اجتماعی</h3>
                    <ul className="space-y-3 text-sm text-gray-700">
                        <li className="flex items-center gap-2">
                            <FaTelegramPlane className="text-lg text-primary" />
                            <span>تلگرام</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <FaInstagram className="text-lg text-primary" />
                            <span>اینستاگرام</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <FaWhatsapp className="text-lg text-primary" />
                            <span>واتساپ</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <FaTwitter className="text-lg text-primary" />
                            <span>ایکس (توییتر)</span>
                        </li>
                    </ul>
                </div>

                <div className="space-y-4 text-sm text-gray-700">
                    <div>
                        <h3 className="mb-2 font-bold text-gray-800">پشتیبانی</h3>
                        <p className="ltr:text-left font-medium text-gray-600">۰۲۱-۵۵۵۴</p>
                    </div>

                    <div>
                        <h3 className="mb-2 font-bold text-gray-800">آدرس</h3>
                        <address className="not-italic leading-6">
                            تهران، اتوبان شیخ فضل‌الله، خیابان فکوری، پلاک، واحد.
                        </address>
                    </div>
                </div>
            </div>


            <hr className="border-t border-gray-200" />


            <div className="py-4 text-center text-xs text-gray-500">
                تمام حقوق این وب‌سایت متعلق به شرکت توريلو است.
            </div>
        </footer>
    );
}
