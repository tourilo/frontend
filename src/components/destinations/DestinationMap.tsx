// src/components/destinations/DestinationMap.tsx
"use client";

import type { Destination } from "@/types/types";

function makeOsmUrls(lat: number, lon: number, zoom = 12) {
    const pad = 0.05;
    const bbox = [lon - pad, lat - pad, lon + pad, lat + pad].join(",");
    const embed = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`;
    const view  = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=${zoom}/${lat}/${lon}`;
    return { embed, view };
}

export default function DestinationMap({ destination }: { destination: Destination }) {
    const lat = typeof destination.latitude === "number" ? destination.latitude : undefined;
    const lon = typeof destination.longitude === "number" ? destination.longitude : undefined;

    if (lat == null || lon == null) return null;

    const { embed, view } = makeOsmUrls(lat, lon);

    return (
        <section dir="rtl" className="mx-auto mt-6 max-w-5xl px-4">
            <h3 className="mb-3 font-modam text-[1rem] font-bold text-gray-800">موقعیت جغرافیایی</h3>

            <div className="relative overflow-hidden rounded-2xl border border-gray-200">
                <iframe
                    title="نقشه مقصد"
                    className="h-80 w-full md:h-[420px]"
                    src={embed}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                />
                <a
                    href={view}
                    target="_blank"
                    rel="noreferrer"
                    className="absolute bottom-3 left-3 rounded-lg bg-white/90 px-3 py-1.5 text-xs font-semibold text-blue-700 shadow hover:bg-white"
                >
                    باز کردن در نقشه
                </a>
            </div>
        </section>
    );
}
