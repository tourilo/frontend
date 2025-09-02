import { DatePicker, DatePickerProps } from "antd";
import { jalaliLocale } from "@/utils/jalaliLocale";
import dayjs, { Dayjs } from "dayjs";
import "dayjs/locale/fa";
import jalaliday from "jalaliday";

dayjs.extend(jalaliday);
dayjs.locale("fa");

type Props = Omit<DatePickerProps, "onChange" | "value"> & {
    value?: string | Dayjs | null;               // ورودی گرگوریان: "YYYY-MM-DD" یا Dayjs
    onChange?: (gregorianYMD: string | null) => void; // خروجی گرگوریان: "YYYY-MM-DD"
};

export default function JalaliDatePicker({ value, onChange, ...rest }: Props) {
    // 1) نرمال‌سازی ورودی روی نیمه‌روز (برای جلوگیری از پرش DST)
    const base: Dayjs | null =
        typeof value === "string"
            ? value
                ? dayjs(value, "YYYY-MM-DD").hour(12).minute(0).second(0).millisecond(0)
                : null
            : value
                ? value.hour(12).minute(0).second(0).millisecond(0)
                : null;

    // 2) مقدار نمایشی (جلالی)
    const display: Dayjs | null = base?.isValid() ? base.calendar("jalali") : null;

    // 3) اگر مقدار نداریم، پنل را با امروزِ جلالی باز کن
    const defaultPickerValue = display ?? dayjs().calendar("jalali");

    // 4) خروجی را قبل از تبدیل، روی نیمه‌روز قفل کن و سپس گرگوری کن
    const handle = (d: Dayjs | null) => {
        if (!d || !d.isValid()) {
            onChange?.(null);
            return;
        }
        // d در حالت جلالی است؛ اول روی 12 ظهر تنظیم کن، بعد به گرگوری برگردان
        const g = d
            .hour(12)
            .minute(0)
            .second(0)
            .millisecond(0)
            .calendar("gregory");
        onChange?.(g.format("YYYY-MM-DD"));
    };

    return (
        <DatePicker
            {...rest}
            allowClear
            locale={jalaliLocale}
            value={display ?? null}
            defaultPickerValue={defaultPickerValue}
            onChange={handle}
            format="YYYY/MM/DD"         // نمایش شمسی
            placeholder="تاریخ"
            className="w-full"
            // اگر برای ری‌مونت ماه/سال نیاز به key داری، از توکن‌های استاندارد استفاده کن:
            // key={(display ?? defaultPickerValue).format("YYYY-MM")}
        />
    );
}
