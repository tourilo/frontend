import HeroDestinations from "@/components/home/destinations/HeroDestinations";
import WhiteNavbar from "@/components/home/WhiteNavbar";
import PopularDestinations from "@/components/home/destinations/PopularDestinations";
import TourGridWithPagination from "@/components/home/destinations/TourGridWithPagination";


export default function Destinations() {
    return (
        <div className="">
            <WhiteNavbar/>
            <HeroDestinations/>
            <PopularDestinations/>
            <TourGridWithPagination pageSize={8}/>
        </div>
    );
}
