"use client";

import { DatePicker, DatePickerProps } from "antd";
import dayjs, { Dayjs } from "dayjs";
import jalaliday from "jalaliday";
import "dayjs/locale/fa";
import { jalaliLocale } from "@/utils/jalaliLocale";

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
    // value می‌تواند ISO باشد (از بک‌اند) یا Dayjs
    const base: Dayjs | null =
        typeof value === "string" ? (value ? dayjs(value) : null) : value ?? null;

    // نمایش جلالی
    const display: Dayjs | null =
        base && base.isValid() ? base.calendar("jalali") : null;

    const handle = (d: Dayjs | null) => {
        if (!d || !d.isValid()) {
            onChange?.(null);
            return;
        }
        // d جلالی است؛ به میلادی برگردان و ISO با offset بساز
        const g = d.calendar("gregory");
        const isoWithOffset = g.format("YYYY-MM-DDTHH:mm:ssZ");
        onChange?.(isoWithOffset);
    };

    return (
        <DatePicker
            {...rest}
            allowClear
            showTime={{ format: "HH:mm:ss" }}
            locale={jalaliLocale}
            value={display}
            onChange={handle}
            format="YYYY/MM/DD HH:mm:ss"
            placeholder="تاریخ و ساعت"
            className="w-full"
        />
    );
}
