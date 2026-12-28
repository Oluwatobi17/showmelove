import Image from "next/image"
import ShowLove from "../../public/showmelove.png";
import { FaRegCircleUser } from "react-icons/fa6";
import { type ReactNode } from "react";

interface UserType{
    username: string;
    about_you: string;
    total_revenue: string | number;
    available_balance: string | number;
    total_revenue_ngn: string | number;
    available_balance_ngn: string | number;
}

export default function DasbhboardNav({data}:{data:UserType | undefined}){
    return <nav className="sticky top-0 shadow z-5 bg-[#fef4f8] px-5 py-2 max-md:px-3 flex justify-between items-center">
        <a href="/" className="hover:opacity-100">
            <Image src={ShowLove} width={200} className="max-md:w-[140px]" height={50} alt="Show me love" />
        </a>

        <div className="flex items-center cursor-pointer">
            <FaRegCircleUser className="text-black text-3xl max-md:text-2xl mr-2" />

            <p className="text-black font-semibold max-md:text-sm">{data?.username}</p>
        </div>
    </nav>
}