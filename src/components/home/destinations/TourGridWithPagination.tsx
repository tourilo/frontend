"use client";

import { useState } from "react";
import { Pagination } from "antd";
import TourCard, { Tour } from "@/components/tour/TourCard/TourCard";

const mockTours: Tour[] = Array.from({ length: 30 }, (_, i) => ({
    id: i + 1,
    title: "تور ماسال (ساحل یاس)",
    city: "لاهیجان",
    province: "گیلان",
    start: "۱۴ خرداد",
    end: "۱۸ خرداد",
    rating: 4.5,
    votes: 72,
    price: "11,498,000",
    image: `/gallery/${(i % 7) + 1}.jpg`,
}));

type Props = {
    tours?: Tour[];
    pageSize?: number;
};

export default function TourGridWithPagination({
                                                   tours = mockTours,
                                                   pageSize = 8,
                                               }: Props) {
    const [page, setPage] = useState(1);

    const start = (page - 1) * pageSize;
    const current = tours.slice(start, start + pageSize);

    return (
        <section className="mx-auto max-w-7xl px-4 py-10">
            <div
                className="
          grid gap-6
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          xl:grid-cols-4
        "
            >
                {current.map((tour) => (
                    <TourCard key={tour.id} tour={tour} />
                ))}
            </div>

            <div className="mt-8 flex justify-center">
                <Pagination
                    current={page}
                    pageSize={pageSize}
                    total={tours.length}
                    onChange={(p) => setPage(p)}
                    showSizeChanger={false}
                    hideOnSinglePage
                />
            </div>
        </section>
    );
}
