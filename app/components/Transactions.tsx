import { PiMoneyWavyDuotone } from "react-icons/pi";
import { GiMoneyStack } from "react-icons/gi";
import { type ReactNode } from "react";

export default function Transaction({data}:ReactNode){
    const d = new Date(data?.date || null);
    
    let color = "text-green-500";
    let status = "Completed";
    if(data?.status=='P'){
        status = "Pending";
        color = "text-yellow-400";
    }else if(data?.status=='F'){
        status = "Failed";
        color = "text-gray-600";
    }

    const AddComma = (number:number) => number.toLocaleString('en-US');

    return <tr className="p-5 my-10 max-lg:text-xs">
        <td>
            <GiMoneyStack className="text-lg" />
        </td>
        <td className="flex flex-col justify-start items-start">
            <span className="text-sm">{d.toLocaleDateString()}</span>
            <span className="text-xs text-gray-500">{d.toLocaleTimeString()}</span>
        </td>
        <td className="text-xs">{data?.benefactor}</td>
        <td className={"uppercase text-xs " + color}>{status}</td>
        <td className={"text-xs " + color}>+{data?.currency=='USD'?'$':'₦'}{AddComma(+data?.amount)}</td>
    </tr>
}