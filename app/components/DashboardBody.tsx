import { FaRegEyeSlash } from "react-icons/fa";
import { LuEye } from "react-icons/lu";
import { FaRegCopy } from "react-icons/fa6";
import { CiLogout } from "react-icons/ci";
import TransactionHistory from "./TransactionHistory";

export default function DashboardBody(){
    return <div className="sticky mr-3 max-md:mr-1 top-20 max-md:top-17 p-3 max-md:p-1 left-[20%] max-lg:left-[27%] max-md:left-[18%] w-7/9 max-lg:max-w-8/9 max-md:w-8/10">
        <div className="flex max-lg:flex-col">
            <div className="card mx-3 max-lg:mx-1 max-md:mx-1 min-w-3/9 mb-5 max-lg:max-w-7/9 max-md:max-w-full max-h-50">
                <p className="text-gray-500 font-semibold text-sm mb-1">Total Revenue</p>

                <div className="flex justify-between items-center">
                    <h2 className="text-4xl max-lg:text-3xl max-md:text-xl font-bold mr-5">$104,000.00</h2>

                    <FaRegEyeSlash className="cursor-pointer" />
                    {/* <LuEye className="cursor-pointer" /> */}
                </div>

                <h5 className="mt-2 text-gray-500 text-sm max-md:text-xs font-bold mr-5">Available Balance: $104,000.00</h5>

                <button className="primary py-2 px-5 my-2 mt-3 rounded-lg flex items-center cursor-pointer">
                    <CiLogout className="mr-1" />

                    Withdraw
                </button>

                <div className="flex justify-between items-center mt-2">
                    <p className="primary-text font-semibold">dac_master</p>

                    <FaRegCopy className="cursor-pointer" />
                </div>
            </div>

            <TransactionHistory />
        </div>
    </div>
}