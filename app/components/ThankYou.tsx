'use client'

import Image from "next/image";
import Success2 from '../../public/success2.png';
import { useState, useEffect } from "react";

interface CreatorDetailsType {
  creator: string;
  amount: number;
  benefactor: string;
  message: string;
  make_secret: boolean;
}

export default function ThankYou({ onClose }: { onClose: () => void }){
    const [creatorDetails, setCreatorDetails] = useState<CreatorDetailsType>();

    useEffect(()=>{
        const token = localStorage.getItem('supportInfo') || "";
        const details = JSON.parse(token);
        setCreatorDetails(details);
    }, []);

    function toTitleCase(str:string) {
        if(typeof(str)!=='string') return;
        
        return str
            .toLowerCase()
            .split(' ')
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    }

    return <div className="tw-modal-scroll-container fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="modal-content-wrapper w-full flex justify-center items-center overflow-y-auto min-h-full xs:items-end">
            <div className="tw-modal-content relative m-auto my-12 tw-active-modal xs:my-0 xs:w-full">
                <div className="w-122.5 max-md:w-90 bg-white rounded-3xl mt-8 xs:w-full xs:pt-8 xs:rounded-b-none xs:mt-20 p-8 px-6 xs:p-4">
                    
                    <Image className="mx-auto w-20 h-auto" src={Success2} alt="Successful Payment" />
                    
                    <h3 className="text-black text-center my-4">Thank you for supporting <span className="font-bold">
                        {toTitleCase(creatorDetails?.creator || "")}
                        </span></h3>

                    <button className="w-full p-2 my-3 rounded-sm cursor-pointer text-white bg-[#fc0140]" onClick={onClose}>Close</button>
                </div>
            </div>
        </div>
    </div>
}