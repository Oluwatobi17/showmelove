import { FaRegCircleUser } from "react-icons/fa6";
import { useEffect, useState, type ReactNode } from "react";
import { ACCESS_TOKEN } from "../constants";

export function UserNav({user, supporters}:{
    user: {username:string};
    supporters: number | undefined;
}){
    const [loggedInUser, setLoggedInUser] = useState("");

    useEffect(()=>{
        const loggedUser = localStorage.getItem(ACCESS_TOKEN) || "";
        setLoggedInUser(loggedUser);
    },[]);

    function toTitleCase(str:string) {
        if(typeof(str)!=='string') return;
        
        return str
            .toLowerCase()
            .split(' ')
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    }

    const username = user?.username;
    const link = "/"+username;

    return <nav className="sticky top-0 shadow z-10 bg-[#fef4f8] px-7 max-md:px-5 py-2 flex justify-between items-center">
        <a href={link} className="flex items-center hover:opacity-100">
            <FaRegCircleUser className="text-black text-4xl max-md:text-2xl mr-2" />

            <div>
                <h5 className="text-black font-semibold text-lg max-md:text-sm">{toTitleCase(username)}</h5>    
                <p className="text-gray-500 text-sm mt-0">{supporters} supporters</p>
            </div>    
        </a>

        {loggedInUser=="" && 
            <div className="flex items-center cursor-pointer">
                <a href="/login" className="text-black text-semibold text-sm">Login</a>
            </div>
        }

        {loggedInUser!="" && 
            <div className="flex items-center cursor-pointer">
                <a href="/dashboard" className="text-black text-semibold text-sm">Dashboard</a>
            </div>
        }
    </nav>
}