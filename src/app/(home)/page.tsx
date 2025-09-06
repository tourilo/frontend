// src/app/page.tsx
import React from "react";
import Navbar from "@/components/home/Navbar";
import Hero from "@/components/home/Hero";
import MoreInfo from "@/components/home/MoreInfo";
import AppDownloadBanner from "@/components/home/AppDownloadBanner";
import PopularTours from "@/components/home/PopularTours";
import EconomicTours from "@/components/home/EconomicTours";
import Events from "@/components/home/Events";

import { getPageSectionsSSR } from "@/api/pageSection/pageSectionService";
import type { GetPageSectionsResponse, PageSection } from "@/types/types";
import EditorsChoice from "@/components/home/EditorsChoice";

export const revalidate = 300;

export default async function Home() {
    let sections: Record<string, unknown> = {};
    try {
        const res: GetPageSectionsResponse = await getPageSectionsSSR({
            title: "home_page",
            page: 1,
            page_size: 1,
        });
        const item: PageSection | undefined = res.content?.[0];
        sections = (item?.sections ?? {}) as Record<string, unknown>;
    } catch {
    }

    return (
        <div>
            <Navbar />
            <Hero data={sections?.hero} />
            <MoreInfo data={sections?.introduction}/>
            <AppDownloadBanner data={sections?.install} />
            <PopularTours data={sections?.tours_headers}/>
            <EconomicTours data={sections?.tours_headers}/>
            <Events data={sections?.tours_headers}/>
            <EditorsChoice data={sections?.tours_headers}  perPage={20}/>
        </div>
    );
}
