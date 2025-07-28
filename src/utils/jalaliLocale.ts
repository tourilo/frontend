// src/lib/jalaliLocale.ts
import type { PickerLocale } from "antd/es/date-picker/generatePicker";
import faIR from "antd/locale/fa_IR";


const months = [
    "فروردین", "اردیبهشت", "خرداد", "تیر",
    "مرداد", "شهریور", "مهر", "آبان",
    "آذر", "دی", "بهمن", "اسفند",
];


const baseLang = faIR.DatePicker?.lang ?? {};


export const jalaliLocale = {
    ...faIR.DatePicker,
    lang: {
        ...baseLang,
        months,
        shortMonths: months,
    },
} as PickerLocale & {
    lang: {
        months: string[];
        shortMonths: string[];
    };
};
