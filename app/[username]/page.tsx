'use client';

import { Suspense, useEffect, useState } from 'react';
import { UserNav } from "../components/UserNav";
import CreatorDetails from '../components/CreatorDetails';
import SupportForm from '../components/SupportForm';
import PaymentPanel from '../components/PaymentPanel';
import ThankYou from '../components/ThankYou';
import Loading from '../components/Loading';
import axios from 'axios';
import { apiUrl } from '../api';

interface CreatorSupporterType{
    id: string;
    transaction_type: string ;
    currency: string;
    make_secret: boolean;
    amount: number;
    date: string;
    status: string;
    payment_method: string;
    benefactor: string;
    message: string;
}

interface SupporterType{
    id: string | number;
    date: string;
    status: string;
    amount: number;
    benefactor: string;
    payment_method: string;
    transaction_type: string;
    make_secret: boolean;
    message: string;
    currency: string;
}

interface CreatorDetailsType{
    username: string;
    about_you: string;
}

export default function Username({params}:{
    params: Promise<{username: string}>;
}){
    const [creatorDetails, setCreatorDetails] = useState<CreatorDetailsType>();
    const [creatorSupporters, setCreatorSupporters] = useState<SupporterType[]>();
    const [hideThankYou, setHideThankYou] = useState(true);
    const [showPaymentPanel, setShowPaymentPanel] = useState(false);

    useEffect(()=>{
        RetrieveCreatorDetails();

        RetrieveCreatorsSupporters();
    }, []);

    const RetrieveCreatorDetails = async () =>{
        const creator = (await params).username;

        try {
            const res = await axios.get(`${apiUrl}/api/get-user/${creator}`);
            
            if(res.status==201 || res.status==200){
                setCreatorDetails(res.data);
            }
        } catch (error: unknown) {
            console.log(error);
        }
    }

    const RetrieveCreatorsSupporters = async () =>{
        const creator = (await params).username;

        try {
            const res = await axios.get(`${apiUrl}/api/lovers-transactions/public/${creator}`);
            
            if(res.status==201 || res.status==200){
                setCreatorSupporters(res.data);
            }
        } catch (error: unknown) {
            console.log(error);
        }
    }

    if(creatorDetails==null) return <Loading />

    return <Suspense fallback={<Loading />}>
        {showPaymentPanel && <PaymentPanel showThankYou={()=>{
            setHideThankYou(false);
            setShowPaymentPanel(false);
            }}
            closePaymentPanel={()=>setShowPaymentPanel(false)}
            />}

        {hideThankYou==false && <ThankYou onClose={()=>{
            setHideThankYou(true);
            window.location.reload();
            }}/>}

        <UserNav user={creatorDetails} supporters={creatorSupporters?.length}/>

        <div className='flex max-md:flex-col justify-evenly mx-auto my-5'>
            <CreatorDetails user={creatorDetails} supporters={creatorSupporters} />

            <SupportForm user={creatorDetails} showPaymentPanel={()=>setShowPaymentPanel(true)}/>
        </div>

        <div className='flex max-md:flex-col justify-between max-md:items-center mx-10 my-5 text-sm text-gray-500'>
            <p className='mb-5'>&copy; Show me Love</p>

            <a href='/signup' className='text-[#fc0140]'>Start your Show Me Love page</a>
        </div>
    </Suspense>
}