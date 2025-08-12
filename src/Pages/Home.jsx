import FlightSearchPage from "../Components/FlightSearchPage/FlightSearchPage"
import { PopularDestination } from "../Components/PopularFlightPage/PopularDestination"

export const Home = ()=>{
    return(
        <>
         <section>
            <FlightSearchPage/>
            <PopularDestination/>
         </section>
        </>
    )
}