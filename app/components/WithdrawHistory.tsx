'use client';

import Withdraws from "./Withdraws"
import { useState, useEffect } from "react";
import MessageInfo from "./MessageInfo";
import api from "../api";

export default function WithdrawHistory(){
    interface TransactionItem{
        id: string | number;
        date: string;
        status: string;
        amount: number;
        transaction_type: string;
        payment_method: string;
        receiving_details: string;
        message: string;
    }

    const [transactions, setTransactions] = useState<null | TransactionItem[]>(null);
    const [message, setMessage] = useState({type:"error", msg:""});

    useEffect(()=>{
        RetriveTransactionHistory();
    }, []);

    const RetriveTransactionHistory = async () => {
        try {
            const res = await api.get(`/api/withdrawal-history/`);
            if (res.status==200 || res.status==201) {
                setTransactions(res.data);
            }
        } catch (error) {
            setMessage({type:"error", msg:"Error loading data. Kindly refresh page"});

            // console.log(error);
        }
    };

    return <div className="overflow-x-scroll">
        {message.msg!="" && <MessageInfo type={message.type} message={message.msg} onClose={()=>setMessage({type:"",msg:""})} />}
                  
        <h2 className="text-2xl font-bold my-3">Withdraw History</h2>

        <div className="min-w-6/9 max-lg:mx-2 max-md:mx-1">
            <table className="custom-table">
                <thead className="border-b-1 border-slate-100 w-full">
                    <tr className="max-lg:text-xs">
                        <th>Date & Time</th>
                        <th>Destination</th>
                        <th>Type</th>
                        <th>Status</th>
                        <th>Amount (USD)</th>
                    </tr>
                </thead>
                 
                {transactions && transactions?.length>0 &&
                    <tbody>
                        {transactions?.map((transaction:TransactionItem) => <Withdraws key={transaction?.id} data={transaction} />)}
                    </tbody>
                }
                    
            </table>

            {transactions?.length==0 && <p className="text-center my-4">No withdraw history</p>}
        </div>
    </div>
}