import WhiteNavbar from "@/components/home/WhiteNavbar";
import AboutUsBanner from "@/components/home/aboutUs/AboutUsBanner";
import HistorySection from "@/components/home/aboutUs/HistorySection";
import Awards from "@/components/home/aboutUs/Awards";
import CompanyGoals from "@/components/home/aboutUs/CompanyGoals";
import {GetPageSectionsResponse, PageSection} from "@/types/types";
import {getPageSectionsSSR} from "@/api/pageSection/pageSectionService";



export default async function AboutUs() {
    let sections: Record<string, unknown> = {};
    try {
        const res: GetPageSectionsResponse = await getPageSectionsSSR({
            title: "about_us",
            page: 1,
            page_size: 1,
        });
        const item: PageSection | undefined = res.content?.[0];
        sections = (item?.sections ?? {}) as Record<string, unknown>;
    } catch {
    }

    return (
        <div>
            <WhiteNavbar />
            <AboutUsBanner data={sections?.hero} />
            <HistorySection data={sections?.history }/>
            <Awards data={sections?.honors} />
            <CompanyGoals data={sections?.goals} />
            {/*<TeamSection/>*/}
        </div>
    );
}
