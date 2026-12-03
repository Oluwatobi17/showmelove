import { MdDashboard } from "react-icons/md";
import { BiMoneyWithdraw } from "react-icons/bi";
import { IoIosLogOut } from "react-icons/io";
import { VscAccount } from "react-icons/vsc";

export default function SideNav({ active:string }){
    return <>
        {/* <div className="flex justify-end items-end w-1/5 my-1 mb-15">
            <RxHamburgerMenu className="primary-text pt-1 text-3xl cursor-pointer" />
        </div> */}

        <div className="transition duration-200 fixed bg-white shadow top-18 max-md:top-14 max-md:shadow min-h-full p-5 w-1/5 max-lg:w-2/9 max-md:w-1/6">
            <a href="/dashboard" className="flex items-center mb-2 px-5 py-3 max-md:px-0 rounded-lg hover:bg-[#fef4f8] hover:opacity-100">
                <MdDashboard className="primary-text text-lg max-md:text-xl max-md:w-full" />

                <p className="primary-text ml-3 max-md:hidden">Dashboard</p>
            </a>

            <a href="/dashboard/withdraw" className="flex items-center mb-2 px-5 py-3 max-md:px-0 rounded-lg hover:bg-[#fef4f8] hover:opacity-100">
                <BiMoneyWithdraw className="primary-text text-lg max-md:w-full" />

                <p className="primary-text ml-3 max-md:hidden">Withdraw</p>
            </a>

            <a href="/dashboard/profile" className="flex items-center mb-2 px-5 py-3 max-md:px-0 rounded-lg hover:bg-[#fef4f8] hover:opacity-100">
                <VscAccount className="primary-text text-lg max-md:w-full" />

                <p className="primary-text ml-3 max-md:hidden">Profile</p>
            </a>

            <a href="/dashboard/logout" className="flex items-center mb-2 px-5 py-3 max-md:px-0 rounded-lg hover:bg-[#fef4f8] hover:opacity-100">
                <IoIosLogOut className="text-gray-500 text-lg max-md:w-full" />

                <p className="text-gray-500 ml-3 max-md:hidden">Logout</p>
            </a>
        </div>
    </>
}