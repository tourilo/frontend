import Hero from "@/components/home/Hero";
import MoreInfo from "@/components/home/MoreInfo";
import AppDownloadBanner from "@/components/home/AppDownloadBanner";
import PopularTours from "@/components/home/PopularTours";
import EconomicTours from "@/components/home/EconomicTours";
import Events from "@/components/home/Events";


export default function Home() {
    return (
        <div className="">
            <Hero/>
            <MoreInfo/>
            <AppDownloadBanner/>
            <PopularTours/>
            <EconomicTours/>
            <Events/>
        </div>
    );
}
