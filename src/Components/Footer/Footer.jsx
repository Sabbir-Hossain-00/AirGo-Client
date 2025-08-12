export const Footer = ()=>{
     return(
        <section className="bg-[#5fa8d3] py-10">
         <div className="container mx-auto px-3 md:px-8 lg:px-12 xl:px-16 2xl:px-24 ">
            <div className="flex justify-between flex-col md:flex-row gap-8 border-b border-b-gray-500 pb-5">
                <div>
                <h1 className=" text-3xl font-medium mb-3"><span className="text-[#b8c0ff]">Air</span><span className="text-[#a9def9]">Go</span></h1>
                <p className="max-w-xs text-gray-700 font-medium">AirGo helps you find the best flights, compare prices, and plan your journey with ease — anytime, anywhere.</p>
            </div>
            <div className=" flex flex-col gap-2">
                <a className="text-lg font-medium" href="#">Help</a>
                <a className="text-lg font-medium" href="#">Setting</a>
                <a className="text-lg font-medium" href="#">Terms & Condition</a>
            </div>
            <div className=" flex flex-col gap-2">
                <a className="text-lg font-medium" href="#">Cookie policy</a>
                <a className="text-lg font-medium" href="#">Privacy plicy</a>
                <a className="text-lg font-medium" href="#">Terms & Condition</a>
                <a className="text-lg font-medium" href="#">Company Details</a>
            </div>
            </div>
            <div className=" flex flex-col justify-center items-center mt-6">
                <p className="text-xs font-medium">Compare and book cheap flights with AirGo</p>
                <h3 className="font-medium">© AirGo Ltd 2001 – 2025</h3>
            </div>
         </div>
        </section>
     )
}