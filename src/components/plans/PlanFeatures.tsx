// src/components/plans/PlanFeatures.tsx
"use client";

import type {Plan} from "@/types/types";
import {FaBusAlt, FaHotel, FaMapMarkerAlt, FaUsers,} from "react-icons/fa";
import {PiAirplaneTilt} from "react-icons/pi";
import {MdTerrain} from "react-icons/md";
import {useMemo} from "react";
import {GiMoneyStack} from "react-icons/gi";

const toFa = (s: string | number) =>
    String(s).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);

type RowProps = {
    icon: React.ReactNode;
    title: string;
    value?: string | number | null;
    sub?: string | null;
};

function FeatureRow({icon, title, value, sub}: RowProps) {
    const val = (value ?? "").toString().trim();
    const subVal = (sub ?? "").toString().trim();
    return (
        <div className="flex items-start gap-3">
      <span className="grid h-9 w-9 place-items-center rounded-lg border border-blue-100 bg-blue-50 text-blue-600">
        {icon}
      </span>
            <div className="leading-6">
                <div className="text-sm font-bold">{title}</div>
                <div className="text-sm text-gray-700">
                    {val ? val : "—"}
                </div>
                {subVal ? (
                    <div className="text-xs text-gray-500 mt-0.5">{subVal}</div>
                ) : null}
            </div>
        </div>
    );
}

export default function PlanFeatures({plan}: { plan: Plan }) {
    const {
        origin,
        destination,
        accommodation,
        transportation,
        transport,
        group_size,
        difficulty,
        difficulty_level,
        suggested_price,
    } = plan;

    const priceFa = useMemo(() => {
        if (suggested_price == null) return null;
        const num = typeof suggested_price === "string" ? Number(suggested_price) : suggested_price;
        return Number.isFinite(num) ? num.toLocaleString("fa-IR") : null;
    }, [suggested_price]);

    const groupText =
        typeof group_size === "number" ? `${toFa(group_size)} نفر` : undefined;

    return (
        <section className="mx-auto max-w-6xl px-4 py-6" dir="rtl">
            <div className="mb-10">
                <h2 className="inline-flex items-center gap-2 text-lg font-extrabold">
                    <span className="h-4 w-1.5 rounded bg-blue-600"/>
                    ویژگی‌های پلن
                </h2>
            </div>
            <div className="md:col-span-2 grid gap-x-10 gap-y-10 sm:grid-cols-3">
                <FeatureRow
                    icon={<FaMapMarkerAlt/>}
                    title="مبدأ"
                    value={origin ?? ""}
                />
                <FeatureRow
                    icon={<FaMapMarkerAlt/>}
                    title="مقصد"
                    value={destination ?? ""}
                />

                <FeatureRow
                    icon={<FaHotel/>}
                    title="اقامتگاه"
                    value={accommodation ?? ""}
                />

                <FeatureRow
                    icon={
                        <span className="flex items-center gap-1">
                <PiAirplaneTilt/>
                <FaBusAlt/>
              </span>
                    }
                    title="حمل‌ و نقل"
                    value={transportation ?? ""}
                    sub={transport ?? ""}
                />

                <FeatureRow
                    icon={<FaUsers/>}
                    title="اندازه گروه"
                    value={groupText?? ""}
                />
                <FeatureRow
                    icon={<GiMoneyStack />}
                    title="بوجه پشنهادي"
                    value={`${priceFa} تومان `}
                />
                
                <FeatureRow
                    icon={<MdTerrain/>}
                    title="درجه سختی"
                    value={difficulty ?? ""}
                    sub={difficulty_level ?? ""}
                />


            </div>
        </section>
    );
}
