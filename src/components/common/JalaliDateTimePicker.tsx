"use client";

import { DatePicker, DatePickerProps } from "antd";
import dayjs, { Dayjs } from "dayjs";
import jalaliday from "jalaliday";
import "dayjs/locale/fa";
import { jalaliLocale } from "@/utils/jalaliLocale";
import { useMemo } from "react";

dayjs.extend(jalaliday);
dayjs.locale("fa");

type Props = Omit<DatePickerProps, "value" | "onChange"> & {
    /** پذیرش string ISO یا Dayjs یا null برای مقدار اولیه */
    value?: string | Dayjs | null;
    /** خروجی: ISO با offset مثل 2025-08-21T02:01:01+04:30 */
    onChange?: (iso: string | null) => void;
};

export default function JalaliDateTimePicker({
                                                 value,
                                                 onChange,
                                                 ...rest
                                             }: Props) {
    // مقدار ورودی: می‌تواند ISO یا Dayjs باشد (گرگوری)
    const base: Dayjs | null = useMemo(() => {
        return typeof value === "string" ? (value ? dayjs(value) : null) : value ?? null;
    }, [value]);

    // مقدار نمایشی: جلالی
    const display: Dayjs | null = base && base.isValid() ? base.calendar("jalali") : null;
    const defaultPickerValue = display ?? dayjs().calendar("jalali");

    const handle = (d: Dayjs | null) => {
        if (!d || !d.isValid()) {
            onChange?.(null);
            return;
        }
        // d جلالی است؛ به گرگوری تبدیل و ISO با offset برگردان
        const g = d.calendar("gregory");
        const isoWithOffset = g.format("YYYY-MM-DDTHH:mm:ssZ");
        onChange?.(isoWithOffset);
    };

    return (
        <DatePicker
            {...rest}
            // کلید وابسته به سال/ماه جلالی → پنل حتماً با تقویم جلالی رندر شود
            key={defaultPickerValue.format("jYYYY-jMM")}
            allowClear
            showTime={{ format: "HH:mm:ss" }}
            locale={jalaliLocale}
            value={display}
            defaultPickerValue={defaultPickerValue}
            onChange={handle}
            format="YYYY/MM/DD HH:mm:ss"
            placeholder="تاریخ و ساعت"
            className="w-full"
        />
    );
}
