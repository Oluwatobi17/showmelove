import { type ReactNode } from "react";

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

export default function Withdraws({data}:{data:TransactionItem}){
    const d = new Date(data?.date || "");
    
    let color = "text-green-500";
    let status = "Completed";
    if(data?.status=='P'){
        status = "Pending";
        color = "text-yellow-400";
    }else if(data?.status=='F'){
        status = "Failed";
        color = "text-gray-600";
    }

    let maxLength = 40;
    const TruncateString = (str:string) => {
        if (str.length <= maxLength) return str;
        return str.slice(0, maxLength) + "...";
    }

    return <tr className="dark:hover:text-black p-5 my-10 max-lg:text-xs">
        <td className="flex flex-col justify-start items-start">
            <span className="text-sm">{d.toLocaleDateString()}</span>
            <span className="text-xs text-gray-500">{d.toLocaleTimeString()}</span>
        </td>
        <td className="text-xs">{TruncateString(data?.receiving_details)}</td>
        <td className="uppercase text-xs">{data?.message}</td>
        <td className={"uppercase text-xs " + color}>{status}</td>
        <td className={"text-xs " + color}>+${data?.amount}</td>
    </tr>
}