import { DatePicker, DatePickerProps } from "antd";
import { jalaliLocale } from "@/utils/jalaliLocale";
import dayjs, { Dayjs } from "dayjs";
import "dayjs/locale/fa";
import jalaliday from "jalaliday";

dayjs.extend(jalaliday);
dayjs.locale("fa");

type Props = Omit<DatePickerProps, "onChange" | "value"> & {
    value?: string | Dayjs | null;
    onChange?: (iso: string | null) => void;
};

export default function JalaliDatePicker({ value, onChange, ...rest }: Props) {

    const src = typeof value === "string" ? dayjs(value) : value;

    const display = src ? src.calendar("jalali") : undefined;

    const handle = (d: Dayjs | null) => {
        onChange?.(d ? d.calendar("gregory").toISOString() : null);
    };

    return (
        <DatePicker
            {...rest}
            locale={jalaliLocale}
            value={display}
            onChange={handle}
            format="YYYY/MM/DD"
            placeholder="تاریخ تولد"
            className="w-full"
        />
    );
}
