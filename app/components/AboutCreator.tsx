import { useRef, useState, FormEvent } from "react";
import { jwtDecode, JwtPayload } from "jwt-decode";
import { ACCESS_TOKEN } from "../constants";
import MessageInfo from "./MessageInfo";
import api from "../api";

interface CreatorDetailsType{
    username: string;
    about_you: string;
}

interface CustomJwtPayload extends JwtPayload {
    user_id: string | number;
}

export default function AboutCreator({data}:{data:CreatorDetailsType | undefined}){
    const aboutRef = useRef<HTMLTextAreaElement>(null);
    const [message, setMessage] = useState({type:"error", msg:""});
    const [IsLoading, setIsLoading] = useState(false);

    const handleUpdateAboutMe = async (e:FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const payload = {
            about_you: aboutRef?.current?.value
        }

        setIsLoading(true);

        try {
            const token = localStorage.getItem(ACCESS_TOKEN) || "";
            const user_id = jwtDecode<CustomJwtPayload>(token)?.user_id;

            const res = await api.put(`/api/update-about/${user_id}/`, payload);
            if (res.status==200 || res.status==201) {
                setMessage({type:"info", msg:"Update Successful"});
            }

            setIsLoading(false);
        } catch (error) {
            setMessage({type:"error", msg:"Error processing your request"});

            setIsLoading(false);
        }
    }

    return <>
        {message.msg!="" && <MessageInfo type={message.type} message={message.msg} onClose={()=>setMessage({type:"",msg:""})} />}
                
        <div className="mx-auto my-5 w-3/9 max-md:relative max-md:left-8 max-md:w-6/9 max-lg:w-5/9">
            <h1 className="text-3xl max-md:text-lg font-bold text-center">About You</h1>

            <form onSubmit={handleUpdateAboutMe}>
                <textarea ref={aboutRef} placeholder="Let people know what you do..." defaultValue={data?.about_you} className="text-black my-2 w-full bg-slate-100 py-3 text-sm px-3 rounded-lg outline-[#fc0140]" rows={4} />
            
                <input type="submit" disabled={IsLoading} value={IsLoading?"Updating...":"Update About You"} className="my-2 w-full bg-[#fc0140] text-white cursor-pointer py-3 hover:opacity-80 text-sm px-3 rounded-lg"/>
            </form>
        </div>
    </>
}