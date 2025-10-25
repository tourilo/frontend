// src/components/home/destinations/HeroDestinations.tsx
"use client";

import React from "react";
import {getStr, isRecord} from "@/utils/functions";

interface DestinationTextProps {
    data?: unknown;
}
export default function DestinationText({ data }: DestinationTextProps) {

    const section = isRecord(data) ? data : {};
    const titlePart1 = getStr(section, "destination_text_title", "ایران، ای دیار رود و کوه و دشت هر گوشه‌ات حکایتی ست از عشق");
    const titlePart2 = getStr(section, "destination_text_subtitle", "اینجا جایی‌ست که کویر و دریا، خاک و آفتاب و باران، شعر و‌موسیقی، هنر و تاریخ در کنار هم نفس می‌کشند. از کاشی‌های فیروزه‌ای اصفهان تا بادگیرهای یزد، از دریای زیبای خزر تا آبی نیلگون خلیج فارس، از نغمه‌ی تار تا عطر نان تازه در کوچه‌ پس کوچه های عاشقی همه‌چیز نشان از روحی دارد که هزاران سال است که دوام آورده است. تاریخ ایران فقط در کتاب ها نیست بلکه در نگاه مردم مهربانش، در تار و پود فرش‌ها و در عطر چای مهمان‌نوازانه‌ای است که بی‌منت تعارف می‌شود. ایران را نمی‌توان فقط دید، باید با تمام وجود حسش کرد");

    return (
        <section className="mx-auto max-w-5xl px-4 py-12">
            <h5 className="text-xl font-bold mb-3">{titlePart1}</h5>
            <p>{titlePart2}</p>
        </section>
    );
}
