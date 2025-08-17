"use client";

import { useMemo, useState } from "react";
import { Button, InputNumber, Slider, Input, DatePicker, Steps } from "antd";
import dayjs, { Dayjs } from "dayjs";
import { toastError, toastSuccess } from "@/utils/toast";

// ====== انواع داده ======
export type QuestionType =
    | "single_choice"
    | "multiple_choice"
    | "numeric"
    | "range"
    | "string"
    | "date";

export interface Question {
    id: string;
    options: string[] | null;
    question_title: string;
    question_type: QuestionType;
}

// مقدار پاسخ بر اساس نوع سؤال
type AnswerValue = string | number | [number, number] | string[];
type AnswersMap = Record<string, AnswerValue | undefined>;

// ====== داده نمونه ======
const mockData: { questions: Question[] } = {
    questions: [
        {
            id: "fbcde6c8-cc30-473d-a9e5-bfc26d87fae1",
            options: ["بسیار نیاز دارم", "تا حدودی نیاز دارم", "نیاز دارم", "تا حدودی نیاز ندارم", "اصلاً نیاز ندارم"],
            question_title: "درحال حاضر، چقدر احساس می‌کنی که نیاز به دور شدن از روزمرگی‌ها و آرامش داری؟",
            question_type: "single_choice",
        },
        {
            id: "2848d76e-9d2a-405e-b840-f537933315af",
            options: ["جنگل", "کوهستان", "ساحل", "کویر"],
            question_title: "به کدام نوع مقصد بیشتر علاقه‌مندی؟",
            question_type: "multiple_choice",
        },
        {
            id: "06e45c75-97f3-46df-96e1-c2c2efcd1702",
            options: null,
            question_title: "بودجه تقریبی هر نفر (میلیون تومان) را انتخاب کن.",
            question_type: "numeric",
        },
        {
            id: "e56325e4-a16c-4e66-8e48-a1c4465743b3",
            options: null,
            question_title: "بازه زمانی ترجیحی‌ات را مشخص کن.",
            question_type: "range",
        },
        {
            id: "f78593a3-c440-4ff9-9662-d6544618365a",
            options: null,
            question_title: "در یک جمله، حال‌وهوای سفری که دوست داری را توصیف کن.",
            question_type: "string",
        },
        {
            id: "41afce04-4fdf-4d01-8b91-61aa872ec634",
            options: null,
            question_title: "تاریخ تقریبی سفر را انتخاب کن.",
            question_type: "date",
        },
    ],
};

// ====== کمکی‌ها ======
const toFa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
const faOrdinals = ["اول", "دوم", "سوم", "چهارم", "پنجم", "ششم", "هفتم", "هشتم", "نهم", "دهم"];

// ساخت آیتم‌های Steps با آیکون سفارشی (شماره داخل دایره)
function makeStepsItems(total: number, current: number) {
    return Array.from({ length: total }, (_, i) => {
        const state = i < current ? "finish" : i === current ? "process" : "wait";
        const base = "h-7 w-7 rounded-full border flex items-center justify-center text-[13px] font-bold";
        const cls =
            state === "process"
                ? "bg-blue-600 text-white border-blue-600"
                : state === "finish"
                    ? "bg-white text-blue-600 border-blue-500"
                    : "bg-white text-gray-400 border-gray-300 opacity-40";

        return {
            title: "",
            status: state as "finish" | "process" | "wait",
            icon: <div className={`${base} ${cls}`}>{toFa(i + 1)}</div>,
        };
    });
}

// ====== صفحه ======
export default function QuestionsPage() {
    const questions = mockData.questions;
    const total = questions.length;

    const [current, setCurrent] = useState(0);
    const [answers, setAnswers] = useState<AnswersMap>({});

    const q = questions[current];

    const canGoNext = useMemo(() => {
        const val = answers[q?.id];
        switch (q?.question_type) {
            case "single_choice":
                return typeof val === "string" && val.trim().length > 0;
            case "multiple_choice":
                return Array.isArray(val) && val.length > 0 && val.every((v) => typeof v === "string");
            case "numeric":
                return typeof val === "number";
            case "range":
                return Array.isArray(val) && val.length === 2 && val.every((v) => typeof v === "number");
            case "string":
                return typeof val === "string" && val.trim().length > 0;
            case "date":
                return typeof val === "string" && val.length > 0;
            default:
                return false;
        }
    }, [answers, q]);

    const handleNext = () => {
        if (!canGoNext) {
            toastError("لطفاً پاسخ بده.");
            return;
        }
        if (current < total - 1) setCurrent((c) => c + 1);
        else toastSuccess("پرسشنامه تکمیل شد!");
    };

    const handlePrev = () => setCurrent((c) => Math.max(0, c - 1));

    // ورودی هر تیپ سؤال با ظاهر یکسان + نوقتایپ
    const renderInput = (q: Question) => {
        const raw = answers[q.id];

        switch (q.question_type) {
            case "single_choice": {
                const selected = typeof raw === "string" ? raw : undefined;
                return (
                    <div className="flex flex-col gap-3">
                        {q.options?.map((opt) => (
                            <button
                                key={opt}
                                type="button"
                                onClick={() => setAnswers((s) => ({ ...s, [q.id]: opt }))}
                                className={[
                                    "w-full text-right px-4 py-3 rounded-xl border transition",
                                    selected === opt ? "border-blue-500 ring-2 ring-blue-200 bg-white" : "border-gray-200 bg-white hover:border-gray-300",
                                ].join(" ")}
                            >
                                <span className="text-[14px]">{opt}</span>
                            </button>
                        ))}
                    </div>
                );
            }

            case "multiple_choice": {
                const sel: string[] = Array.isArray(raw) && raw.every((v) => typeof v === "string") ? (raw as string[]) : [];
                return (
                    <div className="flex flex-col gap-3">
                        {q.options?.map((opt) => {
                            const active = sel.includes(opt);
                            return (
                                <button
                                    key={opt}
                                    type="button"
                                    onClick={() =>
                                        setAnswers((s) => {
                                            const curr: string[] = Array.isArray(s[q.id]) && (s[q.id] as unknown[]).every((v) => typeof v === "string")
                                                ? (s[q.id] as string[])
                                                : [];
                                            return { ...s, [q.id]: active ? curr.filter((x) => x !== opt) : [...curr, opt] };
                                        })
                                    }
                                    className={[
                                        "w-full text-right px-4 py-3 rounded-xl border transition",
                                        active ? "border-blue-500 ring-2 ring-blue-200 bg-white" : "border-gray-200 bg-white hover:border-gray-300",
                                    ].join(" ")}
                                >
                                    <span className="text-[14px]">{opt}</span>
                                </button>
                            );
                        })}
                    </div>
                );
            }

            case "numeric": {
                const numVal = typeof raw === "number" ? raw : undefined;
                return (
                    <div className="rounded-xl border border-gray-200 bg-white p-4">
                        <InputNumber
                            className="w-full [direction:ltr]"
                            min={0}
                            value={numVal}
                            onChange={(val) => setAnswers((s) => ({ ...s, [q.id]: typeof val === "number" ? val : undefined }))}
                        />
                    </div>
                );
            }

            case "range": {
                const isNumArray = Array.isArray(raw) && raw.length === 2 && raw.every((v) => typeof v === "number");
                const rangeVal: [number, number] = isNumArray ? (raw as [number, number]) : [20, 80];
                return (
                    <div className="rounded-xl border border-gray-200 bg-white p-5">
                        <Slider
                            range
                            tooltip={{ open: true }}
                            value={rangeVal}
                            onChange={(val) => {
                                if (Array.isArray(val) && val.length === 2) {
                                    const safe = val.every((v) => typeof v === "number") ? (val as [number, number]) : rangeVal;
                                    setAnswers((s) => ({ ...s, [q.id]: safe }));
                                }
                            }}
                        />
                    </div>
                );
            }

            case "string": {
                const textVal = typeof raw === "string" ? raw : "";
                return (
                    <div className="rounded-xl border border-gray-200 bg-white p-4">
                        <Input.TextArea
                            rows={4}
                            value={textVal}
                            onChange={(e) => setAnswers((s) => ({ ...s, [q.id]: e.target.value }))}
                        />
                    </div>
                );
            }

            case "date": {
                const dateVal: Dayjs | null = typeof raw === "string" && raw ? dayjs(raw) : null;
                return (
                    <div className="rounded-xl border border-gray-200 bg-white p-4">
                        <DatePicker
                            className="w-full"
                            value={dateVal}
                            onChange={(_, dateString) => setAnswers((s) => ({ ...s, [q.id]: dateString }))}
                        />
                    </div>
                );
            }

            default:
                return null;
        }
    };

    return (
        <main className="min-h-[100dvh] bg-white flex items-start justify-center" dir="rtl">
            <section className="w-full max-w-[920px] px-4 md:px-8 pt-8 md:pt-14 pb-10">
                <div className="flex items-center justify-center">
                    <Steps current={current} items={makeStepsItems(total, current)} size="small" responsive={false} className="!px-0" />
                </div>

                {/* تیتر */}
                <div className="mt-6 md:mt-10 text-center">
                    <div className="text-sm text-blue-600 font-bold">سوال {faOrdinals[current] || current + 1}</div>
                    <h1 className="mt-2 text-[18px] md:text-[22px] font-extrabold leading-9">{q.question_title}</h1>
                    <p className="mt-2 text-gray-400 text-[13px]">یک گزینه را انتخاب کن.</p>
                </div>

                {/* گزینه‌ها / ورودی */}
                <div className="mt-6 md:mt-8 max-w-[540px] mx-auto">{renderInput(q)}</div>

                {/* دکمه‌ها */}
                <div className="mt-8 md:mt-10 max-w-[540px] mx-auto flex items-center gap-3">
                    <Button
                        size="large"
                        className="h-11 flex-1 rounded-xl bg-gray-100 border-0 text-gray-600 hover:!bg-gray-200"
                        onClick={handlePrev}
                        disabled={current === 0}
                    >
                        بازگشت
                    </Button>
                    <Button type="primary" size="large" className="h-11 flex-1 rounded-xl font-bold" onClick={handleNext}>
                        {current === total - 1 ? "اتمام" : "ادامه"}
                    </Button>
                </div>
            </section>
        </main>
    );
}
