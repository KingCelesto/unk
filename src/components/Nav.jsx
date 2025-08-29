function Nav(){
    return(
        <>
        <nav className="fixed py-4 bg-transparent backdrop-blur-sm w-full z-50">
            <div className="flex item-center justify-between px-50">
                <a href="./src/components/App.jsx" className="max-h-15 max-w-20 border-contain"><img src="src\assets\logo.png" alt=""/></a>
                <div className="flex gap-13">
                    <ul className="gap-4 flex text-gray-600 items-center text-sm">
                        <a href=""><li>Home</li></a>
                        <a href=""><li>Features</li></a>
                    </ul>
                    <button className="px-5 py-3 text-white bg-[#5c0c1c] rounded-sm font-bold">Get early access</button>
                </div>
            </div>
        </nav>
        </>
    )
}

export default Nav