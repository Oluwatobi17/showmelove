'use client'

import { FaRegEyeSlash } from "react-icons/fa";
import { LuEye } from "react-icons/lu";
import { FaRegCopy } from "react-icons/fa6";
import { CiLogout } from "react-icons/ci";
import { IoMdCheckmark } from "react-icons/io";
import TransactionHistory from "./TransactionHistory";
import { useState, type ReactNode } from "react";

interface UserType{
    username: string;
    about_you: string;
    total_revenue: string;
    available_balance: string;
    total_revenue_ngn: string;
    available_balance_ngn: string;
}

export default function DashboardBody({data}:{data:UserType | undefined}){
    const [showFigures, setShowFigures] = useState(false);
    const [copied, setCopied] = useState(false);

    const AddComma = (number:number) => number.toLocaleString('en-US');

    async function copyReferalToClipboard() {
        const support_link = window.location.hostname + "/" + data?.username;
        try {
            await navigator.clipboard.writeText(support_link);
            setCopied(true);

            setTimeout(()=> setCopied(false), 3000);
        } catch (err) {
            console.error('Failed to copy text: ', err);
        }
    }

    return <div className="text-black sticky mr-3 max-md:mr-1 top-20 max-md:top-17 p-3 max-md:p-1 left-[20%] max-lg:left-[27%] max-md:left-[18%] w-7/9 max-lg:max-w-8/9 max-md:w-8/10">
        <div className="flex max-lg:flex-col">
            <div className="card mx-3 max-lg:mx-1 max-md:mx-1 min-w-3/9 mb-5 max-lg:max-w-7/9 max-md:max-w-full max-h-60">
                <p className="text-gray-500 font-semibold text-sm mb-1">Total Revenue</p>

                {data && <>
                    <div className="flex justify-between items-center">
                        <h2 className="text-3xl max-lg:text-2xl max-md:text-xl font-bold mr-5">
                            ${showFigures?AddComma(+data?.total_revenue):("******")}

                            <span className="text-xs ml-2 text-gray-500">/ NGN {showFigures?AddComma(+data?.total_revenue_ngn || 0):("******")}</span>
                        </h2>

                        {showFigures && <FaRegEyeSlash className="cursor-pointer" onClick={()=>setShowFigures(false)} />}
                        {!showFigures && <LuEye className="cursor-pointer"  onClick={()=>setShowFigures(true)}/>}
                    </div>

                    <h5 className="mt-2 text-gray-500 text-sm max-md:text-xs font-bold mr-5">
                        Available Balance: ${showFigures?AddComma(+data?.available_balance):("******")}

                        <span className="text-xs ml-1 text-gray-500 text-italic">/ (NGN {showFigures?AddComma(+data?.available_balance_ngn):("******")})</span>
                    </h5>
                </>
                }
                <a href="/dashboard/withdraw" className="primary py-2 px-5 my-2 inline-block rounded-lg cursor-pointer">
                    <CiLogout className="mr-1 inline" />

                    Withdraw
                </a>

                <div className="flex justify-between items-center mt-2">
                    <p className="primary-text font-semibold text-sm">{data?.username}</p>

                    {!copied && <FaRegCopy className="cursor-pointer" title="Copy Support Link" onClick={copyReferalToClipboard} />}

                    {copied && <IoMdCheckmark className="text-green-400" />}
                </div>
            </div>

            <TransactionHistory />
        </div>
    </div>
}