'use client';

import DasbhboardNav from "@/app/components/DashboardNav"
import SideNav from "@/app/components/SideNav"
import WithdrawForm from "@/app/components/WithdrawForm"
import Authentication from "@/app/components/Authentification"
import MessageInfo from "@/app/components/MessageInfo"
import WithdrawHistory from "@/app/components/WithdrawHistory";
import { useState, useEffect } from "react"
import { ACCESS_TOKEN } from "@/app/constants";
import { jwtDecode, JwtPayload } from "jwt-decode";
import api from "@/app/api";

interface CustomJwtPayload extends JwtPayload {
    user_id: string | number;
}

interface UserType{
    username: string;
    about_you: string;
    total_revenue: string;
    available_balance: string;
    total_revenue_ngn: string;
    available_balance_ngn: string;
}

export default function Withdraw(){
    const [user, setUserData] = useState<UserType>();
    const [message, setMessage] = useState({type:"error", msg:""});

    useEffect(()=>{
        RetriveUserInfo();
    }, []);

    const RetriveUserInfo = async () => {
        try {
            const user_id = jwtDecode<CustomJwtPayload>(localStorage.getItem(ACCESS_TOKEN) || "").user_id;
            
            const res = await api.get(`/api/user/${user_id}/`);
            if (res.status==200 || res.status==201) {
                setUserData(res.data);
            }
        } catch (error) {
            setMessage({type:"error", msg:"Error loading data. Kindly refresh page"});

            // console.log(error);
        }
    };

    return <Authentication>
        {message.msg!="" && <MessageInfo type={message.type} message={message.msg} onClose={()=>setMessage({type:"",msg:""})} />}
                 
        <DasbhboardNav data={user} />

        <SideNav page="withdraw" />

        <WithdrawForm data={user} />
    </Authentication>
}