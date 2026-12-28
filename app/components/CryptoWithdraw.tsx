'use client';

import { IoMdClose } from "react-icons/io";
import { FormEvent, useRef, useState } from "react";
import axios from "axios";
import MessageInfo from "./MessageInfo";
import api from "../api";

export default function CryptoWithdraw({avail_balance,onClose, onMessage}:{avail_balance:string;onClose():void, onMessage({type,msg}:{type:string; msg:string}):void}){
    const [IsLoading, setIsLoading] = useState(false);
    const [AmountError, setAmountErr] = useState("");
    const [message, setMessage] = useState({type:"error", msg:""});
    const amountRef = useRef<HTMLInputElement>(null);
    const networkRef = useRef<HTMLSelectElement>(null);
    const addressRef = useRef<HTMLInputElement>(null);

    const handleWithdraw = async (e:FormEvent) =>{
        e.preventDefault();

        const data = {
            amount: amountRef?.current?.value || 0,
            currency: networkRef?.current?.value,
            address: addressRef?.current?.value,
        }

        if((+data?.amount) > (+avail_balance) || (+data?.amount)<=0) return;

        setIsLoading(true);

        try {
            const config = {
                headers: {
                    'x-api-key': process.env.NEXT_PUBLIC_NOWPAYMENT_API_KEY,
                    'Content-Type': 'application/json'
                }
            };

            const payload = {
                'address': data.address,
                'currency': data.currency,
                'extra_id': null
            }

            const res = await axios.post("https://api.nowpayments.io/v1/payout/validate-address",payload,config);
            
            if (res.status===201 || res.status===200) {
                try {
                    const response = await api.post(`/api/withdraw/`, {
                        amount: data.amount,
                        payment_method: 'CRYPTO',
                        receiving_details: data.address,
                        network: data.currency,
                    });
                    if (response.status==200 || response.status==201) {
                        onMessage({type:"info", msg:"Withdraw request placed. You will receive fund shortly"});
                        
                        if(amountRef.current && networkRef.current && addressRef.current){
                            amountRef.current.value = "";
                            networkRef.current.value = "";
                            addressRef.current.value = "";
                        }

                        onClose();
                    }
                } catch (error) {
                    setMessage({type:"error", msg:"Error placing request. Kindly try again"});

                    setIsLoading(false);
                }
            }
        } catch (error) {
            if(axios.isAxiosError(error) && error?.code=="ERR_BAD_REQUEST"){
                setMessage({type:"error", msg:"Invalid wallet or network. Kindly check again"});
            }

            setIsLoading(false);
        }
    }

    const handleBalanceCheck = () =>{
        if(amountRef?.current && (+amountRef?.current?.value) > (+avail_balance)){
            setAmountErr("Available Balance: "+avail_balance+" USD");
        }else{
            setAmountErr("");
        }
    }

    return <div className="text-black fixed top-0 left-0 w-full">
        {message.msg!="" && <MessageInfo type={message.type} message={message.msg} onClose={()=>setMessage({type:"",msg:""})} />}
                
        <div onClick={onClose} className="relative bg-gray-900 opacity-10 z-2 w-full h-screen top-0 left-0"></div>

        <div className="absolute top-[15%] shadow z-3 bg-white w-md max-md:w-[90%] mx-auto inset-x-0 rounded-md">
            <div className="bg-white rounded-md p-5 transition duration-300 animate">
                <div className="flex justify-end">
                    <IoMdClose className="cursor-pointer" onClick={onClose}/>
                </div>
                <form onSubmit={handleWithdraw}>
                    <h1 className="font-bold text-2xl mb-3 text-center">Withdraw</h1>

                    <input ref={amountRef} type="number" placeholder="Enter amount to withdraw" className="w-full border-1 border-gray-300 p-2 px-3 mt-3 outline-[#fc0140] text-sm" required onChange={handleBalanceCheck}/>
                    {AmountError!="" && <p className="text-xs text-red-500">{AmountError}</p>}

                    <select ref={networkRef} className="w-full border-1 border-gray-300 p-2 px-3 mt-3 outline-[#fc0140] text-sm" required>
                        <option value="usdttrc20">USDT TRC20</option>
                        <option value="usdterc20">USDT ERC20</option>
                        <option value="usdc">USDC</option>
                    </select>

                    <input ref={addressRef} type="text" placeholder="Enter wallet address" className="w-full border-1 border-gray-300 p-2 px-3 mt-3 outline-[#fc0140] text-sm" required/>
                
                    <input type="submit" value={IsLoading?"Sending Request":"Request Withdraw"} className={"w-full cursor-pointer p-2 px-3 mt-3 text-white bg-[#fc0140] hover:opacity-80 text-sm"+(IsLoading?" opacity-80":"")}/>
                </form>
            </div>
        </div>
    </div>
}