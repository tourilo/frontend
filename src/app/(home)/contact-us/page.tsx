import WhiteNavbar from "@/components/home/WhiteNavbar";
import ContactUsBanner from "@/components/home/contactUs/ContactUsBanner";
import ContactUsSection from "@/components/home/contactUs/ContactUsSection";
import SocialMediaLinks from "@/components/home/contactUs/SocialMediaLinks";
import HeadOffice from "@/components/home/contactUs/HeadOffice";


export default function ContactUs() {
    return (
        <div className="">
            <WhiteNavbar/>
            <ContactUsBanner/>
            <div className="mx-auto max-w-7xl">
                <ContactUsSection/>
                <SocialMediaLinks/>
                <HeadOffice/>
            </div>
        </div>
    );
}
