'use client';

import Transaction from "./Transactions"
import { useState, useEffect } from "react";
import MessageInfo from "./MessageInfo";
import api from "../api";

export default function TransactionHistory(){
    interface TransactionItem{
        key: string | number;
        id: string | number;
        date: string;
        status: string;
        amount: number;
        benefactor: string;
        payment_method: string;
        currency: string;
    }

    const [transactions, setTransactions] = useState<null | TransactionItem[]>(null);
    const [message, setMessage] = useState({type:"error", msg:""});

    useEffect(()=>{
        RetriveTransactionHistory();
    }, []);

    const RetriveTransactionHistory = async () => {
        try {
            const res = await api.get(`/api/lovers-transactions/`);
            if (res.status==200 || res.status==201) {
                setTransactions(res.data);
            }
        } catch (error) {
            setMessage({type:"error", msg:"Error loading data. Kindly refresh page"});

            // console.log(error);
        }
    };

    return <>
        {message.msg!="" && <MessageInfo type={message.type} message={message.msg} onClose={()=>setMessage({type:"",msg:""})} />}
                
        <div className="card min-w-6/9 max-lg:mx-2 max-md:mx-1 overflow-x-scroll">
            <h2 className="text-3xl font-bold mb-2 max-lg:text-2xl max-md:texl-xl">Transaction History</h2>

            <table className="custom-table">
                <thead className="border-b-1 border-slate-100 w-full">
                    <tr className="max-lg:text-xs">
                        <th>Transaction Type</th>
                        <th>Date & Time</th>
                        <th>Supporter</th>
                        <th>Status</th>
                        <th>Amount (USD)</th>
                    </tr>
                </thead>
                
                {transactions && transactions?.length>0 &&
                <tbody>
                    {transactions?.map((transaction:TransactionItem) => <Transaction key={transaction?.id} data={transaction} />)}
                </tbody>
                }
            </table>

            {transactions?.length==0 && <p className="text-center my-3">No transaction history</p>}
            
        </div>
    </>
}