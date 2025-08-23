// src/components/home/Hero.tsx
import React from "react";
import Image from "next/image";
import GalleryStrip from "@/components/home/GalleryStrip";
import { getStr, isRecord } from "@/utils/functions";
import StartQuestionnaireButton from "@/components/home/StartQuestionnaireButton";
// ⬇️ NEW
import StickyTeaser from "@/components/common/StickyTeaser";

interface HeroProps {
    data?: unknown;
}

const Hero: React.FC<HeroProps> = ({ data }) => {
    const hero = isRecord(data) ? data : ({} as Record<string, unknown>);

    const badge1Count = getStr(hero, "badge1_count", "+500");
    const badge1Label = getStr(hero, "badge1_label", "تور متنوع");

    const badge2Part1 = getStr(hero, "badge2_part_1", "مبتنی");
    const badge2Part2 = getStr(hero, "badge2_part_2", "هوش مصنوعی");

    const title1 = getStr(hero, "hero_title_part_1", "هر سفر، فرصتی‌ که");
    const title2 = getStr(hero, "hero_title_part_2", "خودت");
    const title3 = getStr(hero, "hero_title_part_3", "رو پیدا کنی");
    const subtitle = getStr(hero, "hero_subtitle", "بیا تا با هم مسیرهای تازه را زندگی کنیم");

    const teaser = getStr(hero, "question_teaser", "دوست داری بدونی چه سفری مناسبته؟");
    const socialProof = getStr(hero, "social_proof", "بیش از ۵ هزار تجربه‌کننده");

    return (
        <>
            <section id="hero">
                <div className="min-h-80 py-10 flex flex-col md:flex-row justify-between">

                    <div className="hidden md:block relative flex-1">
                        <div className="absolute top-6 left-5 w-30 p-3 flex flex-col items-center justify-center shadow-[0_12px_30px_rgba(0,110,220,0.1)] rounded">
                            <span className="text-main-blue text-2xl font-[700]">{badge1Count}</span>
                            <span className="font-[700]">{badge1Label}</span>
                        </div>

                        <div className="absolute bottom-0 left-10 w-50 p-2 flex gap-2 items-center justify-center shadow-[0_12px_30px_rgba(0,110,220,0.1)] rounded">
                            <Image src="/starBlue.svg" width={17} height={20} alt="star" />
                            <h3 className="text-[0.9rem]">
                                {badge2Part1}{" "}
                                <span className="bg-[linear-gradient(87.53deg,_#5701AD_10.97%,_#006EDC_51.68%)] bg-clip-text text-transparent">
                  {badge2Part2}
                </span>
                            </h3>
                        </div>
                    </div>

                    <div className="px-4 md:flex-[1.3] flex flex-col items-center justify-between gap-7">
                        <div>
                            <h2 className="font-modam font-black text-xl sm:text-2xl lg:text-3xl leading-10 md:leading-15 text-center md:text-right">
                                {title1}{" "}
                                <span className="text-main-orange bg-main-orange/15 rounded-xl px-2 border-2 border-main-orange">
                  {title2}
                </span>{" "}
                                {title3}
                                <br />
                                {subtitle}
                            </h2>
                        </div>

                        {/* The teaser box inside the hero stays as-is */}
                        <div className="max-w-200 gap-4 relative p-2 shadow-[0_12px_30px_rgba(0,110,220,0.1)] rounded">
                            <div className="absolute -top-4 -right-2">
                                <Image src="/starBlue.svg" width={20} height={20} alt="star" />
                            </div>
                            <div className="absolute top-0 right-2">
                                <Image src="/starBlue.svg" width={15} height={20} alt="star" />
                            </div>
                            <div className="flex items-center justify-between">
                                <h3 className="flex-1 font-modam font-bold">{teaser}</h3>
                                <div className="flex-1 flex justify-end">
                                    <StartQuestionnaireButton />
                                </div>
                            </div>
                        </div>
                        <div id="hero-sentinel" aria-hidden="true" className="h-px w-full" />
                        <StickyTeaser teaser={teaser} />
                    </div>

                    {/* Right column */}
                    <div className="mt-10 md:flex-1">
                        <div className="block md:hidden w-50 p-1 flex gap-2 items-center justify-center shadow-[0_12px_30px_rgba(0,110,220,0.1)] rounded">
                            <Image src="/starBlue.svg" width={17} height={20} alt="star" />
                            <h3 className="text-[0.8rem] md:text-[0.9rem]">
                                {badge2Part1}{" "}
                                <span className="bg-[linear-gradient(87.53deg,_#5701AD_10.97%,_#006EDC_51.68%)] bg-clip-text text-transparent">
                  {badge2Part2}
                </span>
                            </h3>
                        </div>

                        <div className="float-left md:float-none ml-10 mt-5 gap-2 py-1 px-1 md:py-3 md:px-2 w-50 flex flex-col items-center justify-center shadow-[0_12px_30px_rgba(0,110,220,0.1)] rounded">
                            <Image src="/people.png" width={80} height={10} alt="people" />
                            <span className="text-[0.8rem] md:text-[0.9rem] font-[500]">{socialProof}</span>
                        </div>

                        <div className="w-full relative">
                            <div className="absolute -top-2 left-10 md:top-10 md:right-30">
                                <Image src="/starYellow.svg" width={25} height={20} alt="star" />
                            </div>
                            <div className="absolute top-7 left-3 md:top-20 md:right-25">
                                <Image src="/starYellow.svg" width={15} height={20} alt="star" />
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <GalleryStrip />
                </div>
            </section>


        </>
    );
};

export default Hero;
