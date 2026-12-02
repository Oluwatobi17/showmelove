import Image from "next/image"
import ShowLove from "../../public/showmelove.png";

export default function Navbar(){
    return <nav className="shadow bg-[#fef4f8] px-5 py-2 max-md:px-3 flex justify-between items-center">
        <a href="/" className="hover:opacity-100">
            <Image src={ShowLove} width={200} className="max-md:w-[140px]" height={50} alt="Show me love" />
        </a>

        <div>
            <a href="/login" className="py-2 px-4 max-md:mx-1 max-md:px-3 rounded-full mx-2 text-sm transition duration-200 font-bold hover:bg-slate-100">Log in</a>
            <a href="/signup" className="py-2 px-4 max-md:mx-1 max-md:px-3 primary rounded-full mx-2 text-sm transition duration-200 font-bold">Sign up</a>
        </div>
    </nav>
}