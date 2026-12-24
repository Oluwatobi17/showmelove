'use client';

import DasbhboardNav from "../components/DashboardNav"
import SideNav from "../components/SideNav"
import DashboardBody from "../components/DashboardBody"
import MessageInfo from "../components/MessageInfo";
import Authentication from "../components/Authentification";
import { useEffect, useState } from "react"
import { jwtDecode } from "jwt-decode"
import { ACCESS_TOKEN } from "../constants"
import api from "../api"

export default function Dashboard(){
    const [user, setUserData] = useState();
    const [message, setMessage] = useState({type:"error", msg:""});

    useEffect(()=>{
        RetriveUserInfo();
    }, []);

    const RetriveUserInfo = async () => {
        try {
            const user_id = jwtDecode(localStorage.getItem(ACCESS_TOKEN)).user_id;
            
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