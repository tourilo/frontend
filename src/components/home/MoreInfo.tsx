// src/components/home/MoreInfo.tsx
import React from "react";
import Image from "next/image";
import { Button } from "antd";
import Link from "next/link";
import {getStr, isRecord} from "@/utils/functions";

interface MoreInfoProps {
    data?: unknown;
}


const MoreInfo: React.FC<MoreInfoProps> = ({ data }) => {
    const intro = isRecord(data) ? data : ({} as Record<string, unknown>);

    const title = getStr(
        intro,
        "introduction_title",
        "با توریلو، سفرت درست همونجوریه که باید باشه!"
    );

    const paragraph = getStr(
        intro,
        "introduction_paragraph",
        "ما توی  توریلو یه کار خیلی ساده اما فوق‌العاده انجام می‌دیم: کمک می‌کنیم تو دقیقاً همون سفری بری که بهت میاد! \
    اینجا خبری از تورهای از پیش‌تعیین‌شده و انتخاب‌های محدود نیست. ما با چند تا سوال ساده ولی هوشمندانه، علایق، بودجه، \
    سبک سفر و شرایط خاص خودت رو درمیاریم و بر اساسش یه تور کاملاً شخصی‌سازی‌شده برات می‌چینیم. یعنی سفری که واقعاً مال خودته — \
    نه یه نسخه‌ی عمومی که به همه پیشنهاد می‌دن. \
    می‌خوای سفر آروم و طبیعت‌گردی بری یا دنبال هیجان و ماجراجویی هستی؟ ترجیح می‌دی هتل لوکس باشی یا تجربه‌ی بوم‌گردی برات جذاب‌تره؟ \
    ما دقیقاً می‌فهمیم چی می‌خوای و همونو برات فراهم می‌کنیم. \
    توریلو برای اون‌هایی‌ـه که می‌خوان متفاوت سفر کنن، دقیق، آسون و با خیال راحت."
    );

    return (
        <section className="mt-4 md:mt-16 px-10 md:px-20 py-10 flex flex-col-reverse md:flex-row items-center justify-center gap-10">
            <div className="flex-1 justify-center items-center">
                <h2 className="mb-5 font-modam font-bold text-2xl">
                    {title}
                </h2>

                <p className="!text-main-gray whitespace-pre-line">{paragraph}</p>

                <div>
                    <Link href="/questionnaires/start">
                        <Button type="primary" className="w-full md:w-30 mt-5 !py-5 !px-7 !font-bold">
                            شروع کن
                        </Button>
                    </Link>
                </div>
            </div>

            <div className="flex-1 flex justify-end items-center">
                <Image
                    src="/infoImage.png"
                    width={500}
                    height={200}
                    alt="مردی که دست های خود را باز کرد"
                    priority
                />
            </div>
        </section>
    );
};

export default MoreInfo;
