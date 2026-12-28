'use client';

import Image from "next/image";
import BannerImg from "../../public/login-bg2.jpg";
import axios from "axios";
import { useRouter } from "next/navigation";
import { apiUrl } from "../api";
import MessageInfo from "./MessageInfo";
import { useState, useRef, FormEvent } from "react";
import { ACCESS_TOKEN } from "../constants";
import { REFRESH_TOKEN } from "../constants";
import { jwtDecode, JwtPayload } from "jwt-decode";

interface CustomJwtPayload extends JwtPayload {
    user_id: string | number;
}

export default function LoginForm(){
    const [message, setMessage] = useState({type:"error", msg:""});
    const router = useRouter();

    const [IsLoading, setIsLoading] = useState(false);
    const usernameRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);

    const handleLogin = async (e:FormEvent<HTMLFormElement>) =>{
        e.preventDefault();

        const data = {
            username: usernameRef?.current?.value.trim(),
            password: passwordRef?.current?.value.trim()
        }

        setIsLoading(true);
        try {
            const res = await axios.post(`${apiUrl}/api/token/`, data);
            
            if (res.status===201 || res.status===200) {
                localStorage.setItem(ACCESS_TOKEN, res.data.access);
                localStorage.setItem(REFRESH_TOKEN, res.data.refresh);
                const id = jwtDecode<CustomJwtPayload>(res.data.access)?.user_id;
                localStorage.setItem("ID", String(id));

                router.push("/dashboard");
            }
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                const response = error.response?.data.details ?? error.message;

                if(error.response?.data.details) setMessage({type:"error", msg:error.response?.data.details});
                else setMessage({type:"error", msg:"Invalid Username or Password"});
            } else {
                console.error(error);
            }
            // setMessage({type:"error", msg:"Chosen password must match confirm password"});
            setIsLoading(false);
        }
    }

    return <>
        {message.msg!="" && <MessageInfo type={message.type} message={message.msg} onClose={()=>setMessage({type:"",msg:""})} />}
        
        <div className="mx-auto my-10 w-3/9 max-md:w-8/9 max-lg:w-5/9">
            <Image alt="" src={BannerImg} fill className="w-full max-md:min-h-full my-18 max-md:my-12 max-h-120 object-cover bg-repeat bg-center -z-10" />

            <h1 className="text-black text-3xl max-md:text-lg font-bold text-center">Welcome Back</h1>

            <form onSubmit={handleLogin}>
                <input type="text" ref={usernameRef} placeholder="Username" className="text-black my-2 w-full bg-slate-100 py-3 text-sm px-3 rounded-lg outline-[#fc0140]"/>
            
                <input type="password" ref={passwordRef} placeholder="Password" className="text-black my-2 w-full bg-slate-100 py-3 text-sm px-3 rounded-lg outline-[#fc0140]"/>
            
                <input type="submit" value={IsLoading?"Submitting...":"Login"} disabled={IsLoading} className="my-2 w-full bg-[#fc0140] text-white cursor-pointer py-3 hover:opacity-80 text-sm px-3 rounded-lg"/>

                <p className="text-black text-center">Forgot Password? <a href="/forgot-password" className="text-[#fc0140]">Here</a></p>
            </form>
        </div>
    </>
}