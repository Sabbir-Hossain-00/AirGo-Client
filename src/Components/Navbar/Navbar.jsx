
export const Navbar = ()=>{
     return(
        <section className="bg-white shadow-md">
         <div className="container mx-auto px-3 md:px-8 lg:px-12 xl:px-16 2xl:px-24 flex justify-between items-center py-4">
             <div><h1 className=" text-3xl font-medium"><span className="text-[#b8c0ff]">Air</span><span className="text-[#a9def9]">Go</span></h1></div>
             <div className=" flex justify-between items-center gap-4">
                <button className="bg-[#b8c0ff] px-4 py-2 rounded-md font-medium">Sign In</button>
             </div>
         </div>
        </section>
     )
}