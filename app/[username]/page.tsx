// import Image from "next/image"
import { Suspense } from 'react';
import { UserNav } from "../components/UserNav";
import CreatorDetails from '../components/CreatorDetails';
import SupportForm from '../components/SupportForm';

// import type { Metadata } from "next";

// export const metadata: Metadata = {
//         title: "Login | Show Me Love",
//         description: "See how much love and support you have gotten so far",
//         };

export default async function Username({params}:{
    params: Promise<{username: string}>;
}){

    return <Suspense fallback={<p>Loading user...</p>}>
        <UserNav params={params}/>

        <div className='flex max-md:flex-col justify-evenly mx-auto my-5'>
            <CreatorDetails />

            <SupportForm />
        </div>

        <div className='flex max-md:flex-col justify-between max-md:items-center mx-10 my-5 text-sm text-gray-500'>
            <p className='mb-5'>&copy; Show me Love</p>

            <a href='/signup' className='text-[#fc0140]'>Start your Show Me Love page</a>
        </div>
    </Suspense>
}