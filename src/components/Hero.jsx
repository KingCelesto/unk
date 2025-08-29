function Hero(){
    return(
        <>
            <main>
                <div id="hero" className="mx-50 flex h-screen gap-15">
                    <div className="gap-10 flex flex-col justify-center">
                        <h1 className="text-5xl text-gray-800 font-black ">Create a simple, beautiful store in minutes.</h1>
                        <p className="font-normal text-lg">We help you build, manage & grow your business. Craft an elegant and user-friendly online shop in just a few minutes.</p>
                        <button className="px-5 py-3 my-6 text-white bg-[#5c0c1c] rounded-sm font-bold justify-left">Join the waitlist</button>
                    </div>
                    <div id="img-con" className="">
                        <img src="src\assets\shopping_bags.svg" alt="testing" className= "h-170 w-380 border-fit"/>
                    </div>
                </div>
            </main>
        </>
    )
}

export default Hero