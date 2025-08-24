import { DatePicker, DatePickerProps } from "antd";
import { jalaliLocale } from "@/utils/jalaliLocale"; // یا "@/lib/jalaliLocale" بسته به مسیر پروژه‌تان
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
    // مقدار پایه (گرگوریان)
    const base: Dayjs | null =
        typeof value === "string" ? (value ? dayjs(value) : null) : value ?? null;

    // مقدار نمایشی (جلالی)
    const display: Dayjs | null = base && base.isValid() ? base.calendar("jalali") : null;

    // اگر مقدار نداشتیم، پنل را با امروزِ جلالی باز کن
    const defaultPickerValue =  display ?? dayjs().calendar("jalali");

    const handle = (d: Dayjs | null) => {
        // خروجی: گرگوریان YYYY-MM-DD
        onChange?.(d && d.isValid() ? d.calendar("gregory").format("YYYY-MM-DD") : null);
    };

    return (
        <DatePicker
            {...rest}
            allowClear
            locale={jalaliLocale}
            value={display}
            defaultPickerValue={defaultPickerValue}
            onChange={handle}
            format="YYYY/MM/DD"
            placeholder="تاریخ"
            className="w-full"
            key={defaultPickerValue.format("jYYYY-jMM")}
        />
    );
}
