// src/app/questionnaires/questions/page.tsx
"use client";

import {useEffect, useMemo, useRef, useState} from "react";
import {Button, Empty, Input, InputNumber, Skeleton, Steps} from "antd";
import {toastError, toastSuccess} from "@/utils/toast";
import {useDefaultExam} from "@/hooks/examination/useExamination";
import {useCreateAnswer, useFinishExam, useLatestAnswers} from "@/hooks/answers/useAnswers";
import type {Question as TQuestion, QuestionKind} from "@/types/types";
import {useRouter} from "next/navigation";
import dynamic from "next/dynamic";
const PersianDatePicker = dynamic(() => import("@/components/common/PersianDatePicker"), { ssr: false });
type AnswerValue = string | number | string[];
type AnswersMap = Record<string, AnswerValue | undefined>;

const toFa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);

function makeStepsItems(total: number, current: number) {
    return Array.from({length: total}, (_, i) => {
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

function valueToAnswerString(val: AnswerValue, type: QuestionKind): string {
    if (type === "multiple_choice" && Array.isArray(val)) return val.join(",");
    return String(val);
}

function parseAnswerForQuestion(answerStr: string, type: QuestionKind): AnswerValue | undefined {
    if (answerStr == null) return undefined;
    switch (type) {
        case "single_choice":
        case "string":
        case "date":
            return answerStr;
        case "multiple_choice":
            return answerStr.split(",").map((s) => s.trim()).filter(Boolean);
        case "numeric": {
            const n = Number(answerStr);
            return Number.isFinite(n) ? n : undefined;
        }
        case "range": {
            const n = parseInt(answerStr, 10);
            return Number.isFinite(n) ? n : undefined;
        }
        default:
            return undefined;
    }
}

export default function QuestionsPage() {
    const {data: exam, isLoading: isExamLoading, isError: isExamError} = useDefaultExam();
    const {data: latest, isLoading: isLatestLoading, isError: isLatestError} = useLatestAnswers();

    const router = useRouter();
    const questions = useMemo<TQuestion[]>(
        () => (exam?.questions ? exam.questions : []),
        [exam?.questions]
    );
    const total = questions.length;

    const [current, setCurrent] = useState(0);
    const [answers, setAnswers] = useState<AnswersMap>({});

    const prefilledRef = useRef(false);

    // Mutations
    const createAns = useCreateAnswer();
    const finishExamMut = useFinishExam();

    const q = questions[current];
    const canGoNext = useMemo(() => {
        if (!q) return false;
        const val = answers[q.id];
        switch (q.question_type) {
            case "single_choice":
                return typeof val === "string" && val.trim().length > 0;
            case "multiple_choice":
                return Array.isArray(val) && val.length > 0 && val.every((v) => typeof v === "string");
            case "numeric":
                return typeof val === "number";
            case "range":
                return typeof val === "number";
            case "string":
                return typeof val === "string" && val.trim().length > 0;
            case "date":
                return typeof val === "string" && val.length > 0;
            default:
                return false;
        }
    }, [answers, q]);

    // فقط روی لود اولیه پری‌فیل و تعیین ایندکس اولیه
    useEffect(() => {
        if (prefilledRef.current) return;
        if (!exam || !latest) return;
        if (!questions.length) return;

        // اگر آزمون قبلاً تکمیل شده، هیچ Pre-fill نکن
        if (latest.is_filled === true) {
            setAnswers({});
            setCurrent(0);
            prefilledRef.current = true;
            return;
        }

        const prevMap: AnswersMap = {};
        for (const a of latest.answers ?? []) {
            const targetQ = questions.find((qq) => qq.id === a.question_id);
            if (!targetQ) continue;
            const parsed = parseAnswerForQuestion(a.answer, targetQ.question_type);
            if (parsed !== undefined) {
                prevMap[a.question_id] = parsed;
            }
        }
        setAnswers(prevMap);

        const firstUnansweredIdx = questions.findIndex((qq) => prevMap[qq.id] === undefined);
        setCurrent(firstUnansweredIdx === -1 ? Math.max(0, questions.length - 1) : firstUnansweredIdx);

        prefilledRef.current = true;
    }, [exam, latest, questions]);

    const handleNext = async () => {
        if (!q || !exam) return;
        if (!canGoNext) {
            toastError("لطفاً پاسخ بده.");
            return;
        }

        const raw = answers[q.id]!;
        const answerStr = valueToAnswerString(raw, q.question_type);

        try {
            await createAns.mutateAsync({
                exam_id: exam.id,
                question_id: q.id,
                question_title: q.question_title,
                answer: answerStr,
            });

            if (current === total - 1) {
                await finishExamMut.mutateAsync(exam.id);

                setAnswers({});
                prefilledRef.current = false;
                toastSuccess("پرسشنامه تکمیل شد!");
                router.push("/questionnaires/plans");
                return;
            }
            setCurrent((c) => Math.min(c + 1, total - 1));
        } catch {
            toastError("ثبت پاسخ/اتمام آزمون با خطا مواجه شد");
        }
    };

    const handlePrev = () => setCurrent((c) => Math.max(0, c - 1));

    const renderInput = (q: TQuestion) => {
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
                                onClick={() => setAnswers((s) => ({...s, [q.id]: opt}))}
                                className={[
                                    "cursor-pointer w-full text-right px-4 py-3 rounded-xl border transition",
                                    selected === opt
                                        ? "border-blue-500 ring-2 ring-blue-200 bg-white"
                                        : "border-gray-200 bg-white hover:border-gray-300",
                                ].join(" ")}
                            >
                                <span className="text-[14px]">{opt}</span>
                            </button>
                        ))}
                    </div>
                );
            }

            case "multiple_choice": {
                const sel: string[] =
                    Array.isArray(raw) && raw.every((v) => typeof v === "string") ? (raw as string[]) : [];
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
                                            const curr: string[] =
                                                Array.isArray(s[q.id]) && (s[q.id] as unknown[]).every((v) => typeof v === "string")
                                                    ? (s[q.id] as string[])
                                                    : [];
                                            return {
                                                ...s,
                                                [q.id]: active ? curr.filter((x) => x !== opt) : [...curr, opt]
                                            };
                                        })
                                    }
                                    className={[
                                        "cursor-pointer w-full text-right px-4 py-3 rounded-xl border transition",
                                        active
                                            ? "border-blue-500 ring-2 ring-blue-200 bg-white"
                                            : "border-gray-200 bg-white hover:border-gray-300",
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
                            onChange={(val) => setAnswers((s) => ({
                                ...s,
                                [q.id]: typeof val === "number" ? val : undefined
                            }))}
                        />
                    </div>
                );
            }

            case "range": {
                // طیف لیکرت: options = [minLabel, maxLabel, count]
                const minLabel = q.options?.[0] || "کمترین";
                const maxLabel = q.options?.[1] || "بیشترین";
                const countRaw = q.options?.[2];
                const count = Math.min(11, Math.max(2, Number.parseInt(String(countRaw ?? "5"), 10) || 5));
                const selected = typeof raw === "number" ? raw : undefined;

                return (
                    <div>
                        <div className="rounded-2xl bg-main-blue text-white p-1 flex gap-1 select-none">
                            {Array.from({length: count}, (_, i) => i + 1).map((n) => (
                                <button
                                    key={n}
                                    type="button"
                                    onClick={() => setAnswers((s) => ({...s, [q.id]: n}))}
                                    className={[
                                        "cursor-pointer flex-1 py-2 md:py-3 rounded-xl text-center font-bold transition",
                                        selected === n ? "bg-white text-black" : "bg-transparent hover:bg-white/10",
                                    ].join(" ")}
                                >
                                    {toFa(n)}
                                </button>
                            ))}
                        </div>

                        <div className="mt-2 flex items-center justify-between text-xs text-gray-600">
                            <span>{minLabel}</span>
                            <span>{maxLabel}</span>
                        </div>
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
                            onChange={(e) => setAnswers((s) => ({...s, [q.id]: e.target.value}))}
                        />
                    </div>
                );
            }

            case "date": {
                const value = typeof raw === "string" ? raw : null;
                return (
                    <div className="rounded-xl border border-gray-200 bg-white p-4">
                        <PersianDatePicker
                            value={value}
                            onChange={(iso) => setAnswers((s) => ({...s, [q.id]: iso ?? undefined}))}
                            placeholder="تاریخ مورد نظر"
                        />
                    </div>
                );
            }

            default:
                return null;
        }
    };

    const renderText = (q: TQuestion) => {
        switch (q.question_type) {
            case "single_choice": {
                return (
                    <p className="mt-2 text-gray-400 text-[13px]">یک گزینه را انتخاب کن.</p>
                );
            }

            case "multiple_choice": {
                return (
                    <p className="mt-2 text-gray-400 text-[13px]">یک یا چند گزینه را انتخاب کن.</p>
                );
            }

            case "numeric": {
                return (
                    <p className="mt-2 text-gray-400 text-[13px]">یک مقدار عددی وارد کن</p>
                );
            }

            case "range": {
                return (
                    <p className="mt-2 text-gray-400 text-[13px]">یک گزینه را انتخاب کن.</p>
                );
            }

            case "string": {
                return (
                    <p className="mt-2 text-gray-400 text-[13px]">یک مقدار متنی وارد کنید</p>
                );
            }

            case "date": {
                return (
                    <p className="mt-2 text-gray-400 text-[13px]">تاریخ را وارد کنید</p>
                );
            }

            default:
                return null;
        }
    };
    // --- رندر ---
    if (isExamLoading || isLatestLoading) {
        return (
            <main className="min-h-[100dvh] flex items-center justify-center px-6">
                <div className="w-full max-w-[920px] space-y-4">
                    <Skeleton active paragraph={{rows: 4}}/>
                    <Skeleton active paragraph={{rows: 8}}/>
                </div>
            </main>
        );
    }

    if (isExamError || isLatestError || !exam || total === 0) {
        return (
            <main className="min-h-[100dvh] flex items-center justify-center px-6">
                <div className="w-full max-w-[720px]">
                    <Empty description="پرسشنامه‌ای برای نمایش وجود ندارد"/>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-[100dvh] bg-white flex items-start justify-center" dir="rtl">
            <section className="w-full max-w-[920px] px-4 md:px-8 pt-8 md:pt-14 pb-10">
                <div className="flex items-center justify-center">
                    <Steps current={current} items={makeStepsItems(total, current)} size="small" responsive={false}
                           className="!px-0"/>
                </div>

                {/* تیتر */}
                <div className="mt-6 md:mt-10 text-center">
                    <div className="text-sm text-blue-600 font-bold">سوال {toFa(current + 1)}</div>
                    <h1 className="mt-2 text-[18px] md:text-[22px] font-extrabold leading-9">{q.question_title}</h1>
                    {renderText(q)}

                </div>

                {/* ورودی‌ها */}
                <div className="mt-6 md:mt-8 max-w-[540px] mx-auto">{renderInput(q)}</div>

                {/* دکمه‌ها */}
                <div className="mt-8 md:mt-10 max-w-[540px] mx-auto flex items-center gap-3">
                    <Button
                        size="large"
                        className="h-11 flex-1 rounded-xl bg-gray-100 border-0 text-gray-600 hover:!bg-gray-200"
                        onClick={handlePrev}
                        disabled={current === 0 || createAns.isPending || finishExamMut.isPending}
                    >
                        بازگشت
                    </Button>
                    <Button
                        type="primary"
                        size="large"
                        className="h-11 flex-1 rounded-xl font-bold"
                        onClick={handleNext}
                        loading={createAns.isPending || finishExamMut.isPending}
                        disabled={!canGoNext}
                    >
                        {current === total - 1 ? "اتمام" : "ادامه"}
                    </Button>
                </div>
            </section>
        </main>
    );
}
