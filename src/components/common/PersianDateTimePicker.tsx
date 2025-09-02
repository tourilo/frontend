"use client";

import DatePicker from "react-multi-date-picker";
import TimePicker from "react-multi-date-picker/plugins/time_picker";
import DateObject from "react-date-object";

import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import gregorian from "react-date-object/calendars/gregorian";
import gregorian_en from "react-date-object/locales/gregorian_en";

import dayjs, { Dayjs } from "dayjs";

type Props = {
    value?: string | Dayjs | null;                // ISO یا Dayjs یا null
    onChange?: (iso: string | null) => void;      // ISO با offset محلی
    placeholder?: string;
    disabled?: boolean;
    className?: string;                            // کانتینر
    inputClassName?: string;                       // استایل input داخلی RMDP
};

function pad(n: number) {
    return String(n).padStart(2, "0");
}

function toISOWithOffset(date: Date): string {
    const y = date.getFullYear();
    const m = pad(date.getMonth() + 1);
    const d = pad(date.getDate());
    const hh = pad(date.getHours());
    const mm = pad(date.getMinutes());
    const ss = pad(date.getSeconds());
    const tzMin = -date.getTimezoneOffset();
    const sign = tzMin >= 0 ? "+" : "-";
    const abs = Math.abs(tzMin);
    const tzh = pad(Math.floor(abs / 60));
    const tzm = pad(abs % 60);
    return `${y}-${m}-${d}T${hh}:${mm}:${ss}${sign}${tzh}:${tzm}`;
}

export default function PersianDateTimePicker({
                                                  value,
                                                  onChange,
                                                  placeholder = "تاریخ و ساعت",
                                                  disabled,
                                                  className = "w-full",
                                                  inputClassName = "text-[0.9rem] w-full h-10 px-3 text-right rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none",
                                              }: Props) {
    // ✅ به‌جای dayjs.invalid() از null-guard + isValid استفاده می‌کنیم
    const base: Dayjs | null =
        typeof value === "string" ? (value ? dayjs(value) : null) : value ?? null;

    const displayValue: DateObject | null = (() => {
        if (!base || !base.isValid()) return null;
        return new DateObject({
            date: base.toDate(),               // JS Date محلی
            calendar: gregorian,
            locale: gregorian_en,
        }).convert(persian, persian_fa);     // نمایش شمسی
    })();

    const handleChange = (d: unknown) => {
        const obj = Array.isArray(d) ? (d[0] as DateObject | undefined) : (d as DateObject | null);
        if (!obj) return onChange?.(null);
        const g = obj.convert(gregorian, gregorian_en);
        const iso = toISOWithOffset(g.toDate()); // خروجی ISO با offset محلی
        onChange?.(iso);
    };

    return (
        <DatePicker
            value={displayValue}
            onChange={handleChange}
            calendar={persian}
            locale={persian_fa}
            format="YYYY/MM/DD HH:mm:ss"        // فقط نمایش
            plugins={[<TimePicker key="t" />]}  // انتخاب ساعت/دقیقه/ثانیه
            inputClass={inputClassName}
            containerClassName={className}
            style={{ width: "100%" }}
            placeholder={placeholder}
            disabled={disabled}
            calendarPosition="bottom-right"
            editable={false}
        />
    );
}
