"use client";

import DatePicker from "react-multi-date-picker";
import DateObject from "react-date-object";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import gregorian from "react-date-object/calendars/gregorian";
import gregorian_en from "react-date-object/locales/gregorian_en";

type Props = {
    value?: string | null;
    onChange?: (iso: string | null) => void;
    placeholder?: string;
    disabled?: boolean;
    className?: string;
    inputClassName?: string;
};

export default function PersianDatePicker({
                                              value,
                                              onChange,
                                              placeholder = "تاریخ",
                                              disabled,
                                              className = "w-full",
                                              inputClassName = "text-[0.9rem] w-full h-10 px-3 text-right rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none",
                                          }: Props) {
    const displayValue =
        value
            ? new DateObject({
                date: value,
                format: "YYYY-MM-DD",
                calendar: gregorian,
                locale: gregorian_en,
            }).convert(persian, persian_fa)
            : null;

    const handleChange = (d: unknown) => {
        const obj = Array.isArray(d) ? d[0] : (d as DateObject | null);
        const iso = obj ? obj.convert(gregorian, gregorian_en).format("YYYY-MM-DD") : null;
        onChange?.(iso);
    };

    return (
        <DatePicker
            value={displayValue}
            onChange={handleChange}
            calendar={persian}
            locale={persian_fa}
            format="YYYY/MM/DD"
            inputClass={inputClassName}
            containerClassName={className}
            style={{ width: "100%" }}                 // تضمین عرض کامل container
            placeholder={placeholder}
            disabled={disabled}
            calendarPosition="bottom-right"
            editable={false}
        />
    );
}
