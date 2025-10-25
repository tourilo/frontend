import WhiteNavbar from "@/components/home/WhiteNavbar";
import ContactUsBanner from "@/components/home/contactUs/ContactUsBanner";
import ContactUsSection from "@/components/home/contactUs/ContactUsSection";
import SocialMediaLinks from "@/components/home/contactUs/SocialMediaLinks";
import HeadOffice from "@/components/home/contactUs/HeadOffice";
import {GetPageSectionsResponse, PageSection} from "@/types/types";
import {getPageSectionsSSR} from "@/api/pageSection/pageSectionService";

export const revalidate = 300;

export default async function ContactUs() {
    let sections: Record<string, unknown> = {};
    try {
        const res: GetPageSectionsResponse = await getPageSectionsSSR({
            title: "contact_us",
            page: 1,
            page_size: 1,
        });
        const item: PageSection | undefined = res.content?.[0];
        sections = (item?.sections ?? {}) as Record<string, unknown>;
    } catch {
    }
    return (
        <div className="">
            <WhiteNavbar/>
            <ContactUsBanner data={sections?.hero}/>
            <div className="mx-auto max-w-7xl">
                <ContactUsSection data={sections?.message}/>
                <SocialMediaLinks data={sections?.social}/>
                <HeadOffice data={sections?.contact_methods}/>
            </div>
        </div>
    );
}
