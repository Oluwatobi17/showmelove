import { GiEternalLove } from "react-icons/gi";
import type { ReactNode } from "react";

interface SupporterType{
    id: string | number;
    date: string;
    status: string;
    amount: number;
    benefactor: string;
    payment_method: string;
    transaction_type: string;
    make_secret: boolean;
    message: string;
    currency: string;
}

interface UserType{
    username: string;
    about_you: string;
}

export default function CreatorDetails({user, supporters}:{user: UserType; supporters:SupporterType[] | undefined}){
    function toTitleCase(str:string) {
        if(typeof(str)!=='string') return;
        
        return str
            .toLowerCase()
            .split(' ')
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    }
    
    return <div className="text-black rounded-xl p-5 mb-5 w-2/5 max-md:w-5/6 max-md:mx-auto bg-gray-100">
        <h3 className="font-semibold text-md">About {toTitleCase(user?.username)}</h3>

        <p className="mt-5 text-sm pb-10 border-b-1 border-b-gray-300">
            {user?.about_you}    
        </p>
        
        {supporters && supporters?.length>0 && 
        <div className="mt-2">
            <h2 className="font-semibold text-xl my-3">Recent Supporters</h2>

            <div className="flex flex-col">
                {supporters?.map((support: SupporterType) => (
                    <div key={support.id} className="flex items-start mb-1 pb-3">
                        <GiEternalLove className="text-lg mr-2 flex-shrink-0" />

                        <div>
                            <p className="text-sm">
                                <span className="font-semibold mr-1">{support.benefactor}</span>
                                became a supporter
                            </p>

                            {support.make_secret === false && (
                                <p className="text-sm p-2 bg-slate-200 rounded-lg">
                                    {support.message}
                                </p>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
        }
    </div>
}