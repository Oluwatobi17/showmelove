'use client';

import Image from "next/image"
import ShowLove from "../../public/showmelove.png";
import { FormEvent, useEffect, useState } from "react";
import { ACCESS_TOKEN } from "../constants";

export default function Navbar(){
    const [loggedInUser, setLoggedInUser] = useState("");
    
    useEffect(()=>{
        const loggedUser = localStorage.getItem(ACCESS_TOKEN) || "";
        setLoggedInUser(loggedUser);
    },[]);

    const handleLogout = (e:FormEvent) =>{
        e.preventDefault();

        setLoggedInUser("");
        localStorage.clear();
    }

    return <nav className="shadow bg-[#fef4f8] px-5 py-2 max-md:px-3 flex justify-between items-center">
        <a href="/" className="hover:opacity-100">
            <Image src={ShowLove} width={200} className="max-md:w-[140px]" height={50} alt="Show me love" />
        </a>

        <div>
            {loggedInUser=="" && <>
                <a href="/login" className="text-black py-2 px-4 max-md:mx-1 max-md:px-3 rounded-full mx-2 text-sm transition duration-200 font-bold hover:bg-slate-100">Log in</a>
                <a href="/signup" className="py-2 px-4 max-md:mx-1 max-md:px-3 primary rounded-full mx-2 text-sm transition duration-200 font-bold">Sign up</a>
            </>}

            {loggedInUser!="" && <>
                <a href="/dashboard" className="text-black py-2 px-4 max-md:mx-1 max-md:px-3 rounded-full mx-2 text-sm transition duration-200 font-bold hover:bg-slate-100">Dashboard</a>
                <a href="/logout" onClick={handleLogout} className="py-2 px-4 max-md:mx-1 max-md:px-3 primary rounded-full mx-2 text-sm transition duration-200 font-bold">Logout</a>
            </>}
        </div>
    </nav>
}