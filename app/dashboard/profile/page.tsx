'use client';

import DasbhboardNav from "@/app/components/DashboardNav"
import SideNav from "@/app/components/SideNav"
import ProfileForm from "@/app/components/ProfileForm"
import AboutCreator from "@/app/components/AboutCreator"
import MessageInfo from "@/app/components/MessageInfo";
import { useState, useEffect } from "react"
import { ACCESS_TOKEN } from "@/app/constants";
import { jwtDecode } from "jwt-decode";
import api from "@/app/api";
import Authentication from "@/app/components/Authentification";

export default function Profile(){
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

        <SideNav page="profile" />

        <AboutCreator data={user} />

        <ProfileForm data={user} />
    </Authentication>
}