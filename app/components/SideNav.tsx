'use client';

import { MdDashboard } from "react-icons/md";
import { BiMoneyWithdraw } from "react-icons/bi";
import { IoIosLogOut } from "react-icons/io";
import { VscAccount } from "react-icons/vsc";
import { useRouter } from "next/navigation";
import { FormEvent } from "react";

export default function SideNav({page}:{page:string}){
    const router = useRouter();

    const handleLogout = (e: FormEvent) =>{
        e.preventDefault();
        localStorage.clear();

        router.push('/login');
    }

    return <>
        {/* <div className="flex justify-end items-end w-1/5 my-1 mb-15">
            <RxHamburgerMenu className="primary-text pt-1 text-3xl cursor-pointer" />
        </div> */}

        <div className="transition duration-200 fixed bg-white shadow top-18 max-md:top-14 max-md:shadow min-h-full p-5 w-1/5 max-lg:w-2/9 max-md:w-1/6">
            <a href="/dashboard" className={"flex items-center mb-2 px-5 py-3 max-md:px-0 rounded-lg hover:bg-[#fef4f8] hover:opacity-100"+ (page=="dashboard"?" active":"")}>
                <MdDashboard className="primary-text text-lg max-md:text-xl max-md:w-full" />

                <p className="primary-text ml-3 max-md:hidden">Dashboard</p>
            </a>

            <a href="/dashboard/withdraw" className={"flex items-center mb-2 px-5 py-3 max-md:px-0 rounded-lg hover:bg-[#fef4f8] hover:opacity-100"+ (page=="withdraw"?" active":"")}>
                <BiMoneyWithdraw className="primary-text text-lg max-md:w-full" />

                <p className="primary-text ml-3 max-md:hidden">Withdraw</p>
            </a>

            <a href="/dashboard/profile" className={"flex items-center mb-2 px-5 py-3 max-md:px-0 rounded-lg hover:bg-[#fef4f8] hover:opacity-100"+ (page=="profile"?" active":"")}>
                <VscAccount className="primary-text text-lg max-md:w-full" />

                <p className="primary-text ml-3 max-md:hidden">Profile</p>
            </a>

            <a href="/dashboard/logout" onClick={handleLogout} className="flex items-center mb-2 px-5 py-3 max-md:px-0 rounded-lg hover:bg-[#fef4f8] hover:opacity-100">
                <IoIosLogOut className="text-gray-500 text-lg max-md:w-full" />

                <p className="text-gray-500 ml-3 max-md:hidden">Logout</p>
            </a>
        </div>
    </>
}