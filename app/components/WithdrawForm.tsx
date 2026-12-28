'use client';

import WithdrawOption from "./WithdrawOption"
import CryptoWithdraw from "./CryptoWithdraw"
import WithdrawHistory from "./WithdrawHistory";
import MessageInfo from "./MessageInfo";
import { useState, type ReactNode } from "react"

interface MessageType{
    error: string;
    msg: string;
}

interface UserType{
    username: string;
    about_you: string;
    total_revenue: string;
    available_balance: string;
    total_revenue_ngn: string;
    available_balance_ngn: string;
}

export default function WithdrawForm({data}:{data:UserType | undefined}){
    const [IsCryptoWithdrawActive, setIsCryptoWithdrawActive] = useState(false);
    const [message, setMessage] = useState({type:"error", msg:""});
    console.log(data);
    const handleWithdraw = (method:string) =>{
        if(method=="Crypto"){
            setIsCryptoWithdrawActive(true);
        }
    }

    return <div className="sticky mr-3 max-md:mr-1 top-20 max-md:top-17 p-3 max-md:p-1 left-[20%] max-lg:left-[27%] max-md:left-[18%] w-7/9 max-lg:max-w-8/9 max-md:w-8/10">
        {message.msg!="" && <MessageInfo type={message.type} message={message.msg} onClose={()=>setMessage({type:"",msg:""})} />}
                 
        <div>
            {IsCryptoWithdrawActive && <CryptoWithdraw avail_balance={data?.available_balance || "0"} onMessage={(value)=>setMessage(value)} onClose={()=>setIsCryptoWithdrawActive(false)} />}

            <h2 className="text-3xl max-md:text-xl font-bold">Withdraw</h2>

            <WithdrawOption onWithdraw={()=>handleWithdraw("Crypto")} method={"Crypto"} extra={"Receive fund into any crypto wallet"} />

            {/* <WithdrawOption onWithdraw={()=>handleWithdraw("Bank")} method={"Bank Transfer"} extra={"Receive fund through wire transfer"} /> */}
        </div>

        <WithdrawHistory />
    </div>
}