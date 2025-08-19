// src/components/common/JalaliDatePicker.tsx
import { DatePicker, DatePickerProps } from "antd";
import { jalaliLocale } from "@/utils/jalaliLocale";
import dayjs, { Dayjs } from "dayjs";
import "dayjs/locale/fa";
import jalaliday from "jalaliday";

dayjs.extend(jalaliday);
dayjs.locale("fa");

type Props = Omit<DatePickerProps, "onChange" | "value"> & {
    value?: string | Dayjs | null;
    onChange?: (gregorianYMD: string | null) => void;
};

export default function JalaliDatePicker({ value, onChange, ...rest }: Props) {
    const base: Dayjs | null =
        typeof value === "string" ? (value ? dayjs(value) : null) : value ?? null;

    const display: Dayjs | null =
        base && base.isValid() ? base.calendar("jalali") : null;

    const handle = (d: Dayjs | null) => {
        onChange?.(d && d.isValid() ? d.calendar("gregory").format("YYYY-MM-DD") : null);
    };

    return (
        <DatePicker
            {...rest}
            allowClear
            locale={jalaliLocale}
            value={display}
            onChange={handle}
            format="YYYY/MM/DD"
            placeholder="تاریخ تولد"
            className="w-full"
        />
    );
}
