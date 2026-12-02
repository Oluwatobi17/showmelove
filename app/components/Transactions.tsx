import { PiMoneyWavyDuotone } from "react-icons/pi";
import { GiMoneyStack } from "react-icons/gi";

export default function Transaction(){
    return <tr className="p-5 my-10 max-lg:text-xs">
        <td>
            <GiMoneyStack className="text-lg" />
        </td>
        <td className="flex flex-col justify-start items-start">
            <span>Nov 24, 2026</span>
            <span className="text-xs text-gray-500">10:09 AM</span>
        </td>
        <td className="uppercase text-green-500 text-xs">Completed</td>
        <td className="text-green-500">+$17</td>
    </tr>
}