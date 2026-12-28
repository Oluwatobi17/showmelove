'use client';

import DasbhboardNav from "../components/DashboardNav"
import SideNav from "../components/SideNav"
import DashboardBody from "../components/DashboardBody"
import MessageInfo from "../components/MessageInfo";
import Authentication from "../components/Authentification";
import { useEffect, useState } from "react"
import { jwtDecode, JwtPayload } from "jwt-decode"
import { ACCESS_TOKEN } from "../constants"
import api from "../api"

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

export default function Dashboard(){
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

        <SideNav page="dashboard" />

        <DashboardBody data={user} />
    </Authentication>
}