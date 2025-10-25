import HeroDestinations from "@/components/home/destinations/HeroDestinations";
import WhiteNavbar from "@/components/home/WhiteNavbar";
import PopularDestinations from "@/components/home/destinations/PopularDestinations";
import TourGridWithPagination from "@/components/home/destinations/TourGridWithPagination";
import {GetPageSectionsResponse, PageSection} from "@/types/types";
import {getPageSectionsSSR} from "@/api/pageSection/pageSectionService";
import DestinationText from "@/components/home/destinations/DestinationText";

export default async function Destinations() {
    let sections: Record<string, unknown> = {};
    try {
        const res: GetPageSectionsResponse = await getPageSectionsSSR({
            title: "destinations",
            page: 1,
            page_size: 1,
        });
        const item: PageSection | undefined = res.content?.[0];
        sections = (item?.sections ?? {}) as Record<string, unknown>;
    } catch {
    }
    console.log(sections)
    return (
        <div className="">
            <WhiteNavbar/>
            <HeroDestinations data={sections?.introduction}/>
            <TourGridWithPagination pageSize={8}/>
            <DestinationText data={sections?.destination_text}/>
            <PopularDestinations data={sections?.best_destination}/>
        </div>
    );
}
