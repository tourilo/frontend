"use client";

import Image from "next/image";

type Member = {
    id: number;
    name: string;
    role: string;
};


const avatar = "/defaultProfile.jpg";

const members: Member[] = [
    { id: 1, name: "سالار صوابى‌نوبى", role: "CEO" },
    { id: 2, name: "حمیدرضا اصغری",   role: "CTO" },
    { id: 3, name: "بیبا گولیانی",     role: "Android Developer" },
    { id: 4, name: "درنا مَنکوری",     role: "Web Development Manager" },
    { id: 5, name: "کیارش اکبری دو‌دهان", role: "Product Designer" },
    { id: 6, name: "مریم سیاحیه",      role: "Web Development Manager" },
];

export default function TeamSection() {
    return (
        <section className="mx-auto max-w-7xl px-4 py-16">
            <h2 className="mb-8 text-right font-modam text-2xl font-bold">
                تیم&nbsp;<span className="text-main-blue">توریلو</span>
            </h2>

            <div
                className="
          grid gap-6
          grid-cols-2
          sm:grid-cols-3
          md:grid-cols-4
          lg:grid-cols-6
        "
            >
                {members.map((m) => (
                    <article
                        key={m.id}
                        className="rounded-2xl border border-gray-200 bg-white p-4 text-center shadow-sm"
                    >
                        <div className="relative mx-auto mb-3 h-36 w-full overflow-hidden rounded-2xl">
                            <Image
                                src={avatar}
                                alt={m.name}
                                fill
                                className="object-cover"
                                sizes="(max-width: 640px) 40vw, (max-width: 1024px) 20vw, 160px"
                            />
                        </div>

                        <h3 className="font-bold text-gray-800">{m.name}</h3>
                        <p className="mt-2 text-xs text-gray-500">{m.role}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}
