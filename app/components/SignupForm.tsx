'use client';

import Image from "next/image";
import BannerImg from "../../public/login-bg2.jpg";
import { useRef, FormEvent, useState  } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { apiUrl } from "../api";
import MessageInfo from "./MessageInfo";

export default function SignupForm(){
    const [message, setMessage] = useState({type:"error", msg:""});
    const router = useRouter();

    const [IsLoading, setIsLoading] = useState(false);
    const emailRef = useRef<HTMLInputElement>(null);
    const usernameRef = useRef<HTMLInputElement>(null);
    const aboutYouRef = useRef<HTMLTextAreaElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const confirmPasswordRef = useRef<HTMLInputElement>(null);

    const handleSignUp = async (e:FormEvent<HTMLFormElement>) =>{
        e.preventDefault();

        const data = {
            email: emailRef?.current?.value.trim(),
            username: usernameRef?.current?.value.trim(),
            about_you: aboutYouRef?.current?.value.trim(),
            password: passwordRef?.current?.value.trim()
        }

        if(data.password !== confirmPasswordRef?.current?.value.trim() || data.password==""){
            setMessage({type:"error", msg:"Chosen password must match confirm password"});
            return;
        }

        try {
            const res = await axios.post(`${apiUrl}/api/signup/`, data);
            if (res.status === 201) {
                router.push("/login");
            }
        } catch (error) {
            if (axios.isAxiosError(error)) {
                if (error?.response?.data?.username) {
                    setMessage({type:"error", msg:error?.response?.data?.username});
                } else if (error?.response?.data?.password) {
                    setMessage({type:"error", msg:error?.response?.data?.password});
                }else if (error?.response?.data?.email) {
                    setMessage({type:"error", msg:error?.response?.data?.email});
                }else {
                    setMessage({type:"error", msg:"Error creating your account. Kindly try again"});
                }
            }
            // setMessage({type:"error", msg:"Chosen password must match confirm password"});
            setIsLoading(false);
        }
    }

    return <>
        {message.msg!="" && <MessageInfo type={message.type} message={message.msg} onClose={()=>setMessage({type:"",msg:""})} />}

        <div className="mx-auto my-5 w-3/9 max-md:w-8/9 max-lg:w-5/9">
            <Image alt="" src={BannerImg} fill className="w-full max-md:min-h-full my-18 max-md:my-12 max-h-120 object-cover bg-repeat bg-center -z-10" />

            <h1 className="text-black text-3xl max-md:text-lg font-bold text-center">Create an account</h1>

            <form onSubmit={handleSignUp}>
                <input type="email" ref={emailRef} placeholder="Email" className="text-black my-2 w-full bg-slate-100 py-3 text-sm px-3 rounded-lg outline-[#fc0140]" required/>
                
                <input type="text" ref={usernameRef} placeholder="Username" className="text-black my-2 w-full bg-slate-100 py-3 text-sm px-3 rounded-lg outline-[#fc0140]" required/>

                <textarea placeholder="Let people know what you do..." ref={aboutYouRef} className="text-black my-2 w-full bg-slate-100 py-3 text-sm px-3 rounded-lg outline-[#fc0140]" rows={4} required/>

                <input type="password" placeholder="Password" ref={passwordRef} className="text-black my-2 w-full bg-slate-100 py-3 text-sm px-3 rounded-lg outline-[#fc0140]" required/>
            
                <input type="password" placeholder="Confirm Password" ref={confirmPasswordRef} className="text-black my-2 w-full bg-slate-100 py-3 text-sm px-3 rounded-lg outline-[#fc0140]" required/>
            
                <input type="submit" value={IsLoading?"Submitting":"Sign Up"} disabled={IsLoading} className="my-2 w-full bg-[#fc0140] text-white cursor-pointer py-3 hover:opacity-80 text-sm px-3 rounded-lg" required/>
            </form>
        </div>
    </>
}