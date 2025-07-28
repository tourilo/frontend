// src/components/TourCard.tsx
import { AiFillStar } from "react-icons/ai";
import { BsCalendar4 } from "react-icons/bs";
import Image from "next/image";
import {IoLocationOutline} from "react-icons/io5";

export type Tour = {
    id: number;
    title: string;
    city: string;
    province: string;
    start: string;
    end: string;
    rating: number;
    votes: number;
    price: string;
    image: string;
};

export default function TourCard({ tour }: { tour: Tour }) {
    return (
        <article className="rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="relative h-40 w-full overflow-hidden rounded-t-2xl">
                <Image src={tour.image} alt={tour.title} fill className="object-cover" />
            </div>

            <div className="space-y-5 p-4 text-sm">
                <h3 className="flex justify-between line-clamp-1 font-bold leading-6">
                    {tour.title}
                    <span className="mr-2 inline-flex items-center gap-0.5 font-normal text-gray-500"><AiFillStar className="text-yellow-400" />{tour.rating}  ({tour.votes} نفر) </span>
                </h3>

                <div className="flex justify-between text-gray-600">
                    <span className="flex items-center gap-1" ><IoLocationOutline className="text-main-orange"/>{`${tour.city}، ${tour.province}`}</span>
                    <span className="flex items-center gap-1"><BsCalendar4 className="text-main-orange text-[0.7rem]"/> {tour.start} تا {tour.end} </span>
                </div>

                <div className="flex items-center justify-between pt-2 text-xs text-gray-500">
                    <div>
                        قیمت برای هر نفر
                    </div>
                    <div className="mt-1 font-bold text-[0.8rem] text-main-blue"> {tour.price} تومان </div>
                </div>
            </div>
        </article>
    );
}
