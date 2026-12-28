'use client';

import Image from "next/image";
import BannerImg from "../../public/login-bg2.jpg";
import Navbar from "../components/Navbar";
import { apiUrl } from "../api";
import MessageInfo from "../components/MessageInfo";
import Loading from "../components/Loading";
import { useSearchParams } from "next/navigation";
import { FormEvent, useState, useRef, Suspense } from "react";
import axios from "axios";
// import type { Metadata } from "next";

// export const metadata: Metadata = {
//   title: "Reset Password | Show Me Love",
//   description: "Change your ShowMeLove account password",
// };

function ResetPasswordForm(){
    const newPasswordRef = useRef<HTMLInputElement>(null);
    const confirmPasswordRef = useRef<HTMLInputElement>(null);
    const [message, setMessage] = useState({type:"error", msg:""});
    const [IsLoading, setIsLoading] = useState(false);
    const searchParams = useSearchParams();

    const handlePasswordReset = async (e:FormEvent) =>{
        e.preventDefault();

        const data = {
            new_password: newPasswordRef?.current?.value.trim(),
            confirm_password: confirmPasswordRef?.current?.value.trim(),
            uid: searchParams.get("uid"),
            token: searchParams.get("token"),
        }

        if(data.new_password!=data.confirm_password || data.new_password==""){
            setMessage({type:"error", msg:"New Password does not match confirm password"});
            return;
        }

        if(data.uid=="" || data.token==""){
            setMessage({type:"error", msg:"Unauthorised"});
            return;
        }

        setIsLoading(true);

        try {
            const res = await axios.post(`${apiUrl}/api/password-reset/confirm/`, data)
            
            setMessage({type:"info", msg:"Successfully. Kindly login with your new password"});
            setIsLoading(false);

            if(newPasswordRef?.current && confirmPasswordRef?.current){
                newPasswordRef.current.value = "";
                confirmPasswordRef.current.value = "";
            }

            // router.push('/login');
        } catch (error) {
            setMessage({type:"error", msg:"Error resetting password!"});
            setIsLoading(false);
        }
    }

    return <>
        <Navbar />
        {message.msg!="" && <MessageInfo type={message.type} message={message.msg} onClose={()=>setMessage({type:"",msg:""})} />}
                  
        <div className="mx-auto my-10 w-3/9 max-md:w-8/9 max-lg:w-5/9">
            <Image alt="" src={BannerImg} fill className="w-full max-md:min-h-full my-18 max-md:my-12 max-h-120 object-cover bg-repeat bg-center -z-10" />

            <h1 className="text-black text-3xl max-md:text-lg font-bold text-center">Setup Password</h1>

            <form onSubmit={handlePasswordReset}>
                <input type="password" ref={newPasswordRef} placeholder="New Password" className="text-black my-2 w-full bg-slate-100 py-3 text-sm px-3 rounded-lg outline-[#fc0140]"/>
        
                <input type="password" ref={confirmPasswordRef} placeholder="Confirm Password" className="text-black my-2 w-full bg-slate-100 py-3 text-sm px-3 rounded-lg outline-[#fc0140]"/>
        
                <input type="submit" value={IsLoading?"Setting Password...":"Set Password"} className="my-2 w-full bg-[#fc0140] text-white cursor-pointer py-3 hover:opacity-80 text-sm px-3 rounded-lg"/>

                <p className="text-black text-center">Have an account? <a href="/login" className="text-[#fc0140]">Login</a></p>
            </form>
        </div>
    </>
}

export default function ResetPassword (){
    return <Suspense fallback={<Loading />}>
        <ResetPasswordForm />
    </Suspense>
}