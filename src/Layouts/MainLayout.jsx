import { Footer } from "../Components/Footer/Footer"
import { Navbar } from "../Components/Navbar/Navbar"
import { Home } from "../Pages/Home"

export const MainLayout = ()=>{
    return (
        <section className=" bg-[#f8f9fa]">
          <header>
            <nav>
                <Navbar/>
            </nav>
          </header>
          <main className=" min-h-[70vh]">
            <Home/>
          </main>
          <footer>
             <Footer/>
          </footer>
        </section>
    )
}