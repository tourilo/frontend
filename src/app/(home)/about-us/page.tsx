import WhiteNavbar from "@/components/home/WhiteNavbar";
import AboutUsBanner from "@/components/home/aboutUs/AboutUsBanner";
import HistorySection from "@/components/home/aboutUs/HistorySection";
import Awards from "@/components/home/aboutUs/Awards";
import CompanyGoals from "@/components/home/aboutUs/CompanyGoals";
import TeamSection from "@/components/home/aboutUs/TeamSection";


export default function AboutUs() {
    return (
        <div className="">
            <WhiteNavbar/>
            <AboutUsBanner/>
            <HistorySection/>
            <Awards/>
            <CompanyGoals/>
            <TeamSection/>
        </div>
    );
}
