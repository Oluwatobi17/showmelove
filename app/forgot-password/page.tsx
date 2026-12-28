'use client';

import Image from "next/image";
import BannerImg from "../../public/login-bg2.jpg";
import Navbar from "../components/Navbar";
import MessageInfo from "../components/MessageInfo";
// import type { Metadata } from "next";
import { useRef, useState, FormEvent } from "react";
import { apiUrl } from "../api";
import axios from "axios";

// export const metadata: Metadata = {
//   title: "Forgot Password | Show Me Love",
//   description: "Retrieve your ShowMeLove account password",
// };

export default function ForgotPassword(){
    const emailRef = useRef<HTMLInputElement>(null);
    const [message, setMessage] = useState({type:"error", msg:""});
    const [IsLoading, setIsLoading] = useState(false);

    const handlePasswordReset = async (e:FormEvent) =>{
        e.preventDefault();

        setIsLoading(true);
        try{
            const data = {
                email: emailRef?.current?.value.trim()
            }

            const res = await axios.post(`${apiUrl}/api/password-reset/`, data);

            if(emailRef?.current) emailRef.current.value = "";
            setMessage({type:"info", msg:"An Email has been sent to you"});

            console.log(res);
            setIsLoading(false);
        }catch (error){
            setMessage({type:"error", msg:"An error has occured. Kindly try again"});
            setIsLoading(false);
        }        
    }

    return <>
        <Navbar />
        {message.msg!="" && <MessageInfo type={message.type} message={message.msg} onClose={()=>setMessage({type:"",msg:""})} />}
                
        <div className="mx-auto my-10 w-3/9 max-md:w-8/9 max-lg:w-5/9">
            <Image alt="" src={BannerImg} fill className="w-full max-md:min-h-full my-18 max-md:my-12 max-h-120 object-cover bg-repeat bg-center -z-10" />

            <h1 className="text-black text-3xl max-md:text-lg font-bold text-center">Forgot Password</h1>

            <form onSubmit={handlePasswordReset}>
                <input type="email" ref={emailRef} placeholder="Email" className="text-black my-2 w-full bg-slate-100 py-3 text-sm px-3 rounded-lg outline-[#fc0140]"/>
            
                <input type="submit" disabled={IsLoading} value={IsLoading?"Resetting Password...":"Reset Password"} className="my-2 w-full bg-[#fc0140] text-white cursor-pointer py-3 hover:opacity-80 text-sm px-3 rounded-lg outline-[#fc0140]"/>

                <p className="text-black text-center">Have an account? <a href="/login" className="text-[#fc0140]">Login</a></p>
            </form>
        </div>
    </>
}