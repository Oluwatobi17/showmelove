import { useRef, useState, FormEvent } from "react";
import { jwtDecode, JwtPayload } from "jwt-decode";
import { ACCESS_TOKEN } from "../constants";
import MessageInfo from "./MessageInfo";
import api from "../api";
import axios from "axios";

interface CreatorType {
    email: string;
    username: string;
    about_you: string;
    total_revenue: string | number;
    available_balance: string | number;
    total_revenue_ngn: string | number;
    available_balance_ngn: string | number;
}

interface CustomJwtPayload extends JwtPayload {
    user_id: string | number;
}

export default function ProfileForm({data}:{data:CreatorType | undefined}){
    const passwordRef = useRef<HTMLInputElement>(null);
    const newPasswordRef = useRef<HTMLInputElement>(null);
    const confirmPasswordRef = useRef<HTMLInputElement>(null);
    const [message, setMessage] = useState({type:"error", msg:""});
    const [IsLoading, setIsLoading] = useState(false);

    const handleUpdatePassword = async (e:FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const payload = {
            old_password: passwordRef?.current?.value,
            new_password: newPasswordRef?.current?.value,
        }

        if(confirmPasswordRef?.current?.value!=payload.new_password || payload.new_password==""){
            setMessage({type:"error", msg:"Chosen password must match confirm password"});
            return;
        }

        setIsLoading(true);

        try {
            const token = localStorage.getItem(ACCESS_TOKEN) || "";
            const user_id = jwtDecode<CustomJwtPayload>(token)?.user_id;

            const res = await api.put(`/api/changepassword/${user_id}/`, payload);
            if (res.status==200 || res.status==201) {
                setMessage({type:"info", msg:"Password Update Successful"});
            }

            setIsLoading(false);

            if(passwordRef?.current?.value && newPasswordRef?.current?.value && newPasswordRef?.current?.value && confirmPasswordRef?.current?.value){
                passwordRef.current.value = "";
                newPasswordRef.current.value = "";
                confirmPasswordRef.current.value = "";
            }
        } catch (error) {
            if(axios.isAxiosError(error)){
                let msg = error?.response?.data?.new_password || error?.response?.data?.detail;
                if(msg==undefined) msg = "Invalid Password";
                
                setMessage({type:"error", msg:msg});
            }

            setIsLoading(false);
        }
    }

    return <>
        {message.msg!="" && <MessageInfo type={message.type} message={message.msg} onClose={()=>setMessage({type:"",msg:""})} />}
                
        <div className="mx-auto my-5 w-3/9 max-md:relative max-md:left-8 max-md:w-6/9 max-lg:w-5/9">
            <h1 className="text-3xl max-md:text-lg font-bold text-center">Your Profile</h1>

            <form onSubmit={handleUpdatePassword} className="text-black">
                <input type="email" placeholder="Email" disabled={true} defaultValue={data?.email} className="my-2 w-full bg-slate-100 py-3 text-sm px-3 rounded-lg outline-[#fc0140]"/>
                
                <input type="text" placeholder="Username" disabled={true} defaultValue={data?.username} className="my-2 w-full bg-slate-100 py-3 text-sm px-3 rounded-lg outline-[#fc0140]"/>
            
                <input type="password" ref={passwordRef} placeholder="Old Password" className="my-2 w-full bg-slate-100 py-3 text-sm px-3 rounded-lg outline-[#fc0140]"/>

                <input type="password" ref={newPasswordRef} placeholder="New Password" className="my-2 w-full bg-slate-100 py-3 text-sm px-3 rounded-lg outline-[#fc0140]"/>

                <input type="password" ref={confirmPasswordRef} placeholder="Confirm Password" className="my-2 w-full bg-slate-100 py-3 text-sm px-3 rounded-lg outline-[#fc0140]"/>
            
                <input type="submit" value={IsLoading?"Updating Password...":"Update Password"} disabled={IsLoading} className="my-2 w-full bg-[#fc0140] text-white cursor-pointer py-3 hover:opacity-80 text-sm px-3 rounded-lg"/>
            </form>
        </div>
    </>
}