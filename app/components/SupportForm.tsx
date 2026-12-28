import { ReactNode, FormEvent, useRef } from "react"

interface UserType{
    username: string;
    about_you: string;
}

export default function SupportForm({user, showPaymentPanel}:{user: UserType; showPaymentPanel:() => void}){
    const amountRef = useRef<HTMLInputElement>(null);
    const nameRef = useRef<HTMLInputElement>(null);
    const messageRef = useRef<HTMLTextAreaElement>(null);
    const makesecretRef = useRef<HTMLInputElement>(null);

    const handleSupport = async (e:FormEvent<HTMLFormElement>) =>{
        e.preventDefault();

        const data = {
            creator: user?.username,
            amount: amountRef?.current?.value.trim(),
            benefactor: nameRef?.current?.value.trim(),
            message: messageRef?.current?.value.trim(),
            make_secret: makesecretRef?.current?.checked,
        }
        
        localStorage.setItem('supportInfo', JSON.stringify(data));
        showPaymentPanel();

        // amountRef.current.value = "";
        // nameRef.current.value = "";
        // messageRef.current.value = "";
    }

    function toTitleCase(str:string) {
        if(typeof(str)!=='string') return;
        
        return str
            .toLowerCase()
            .split(' ')
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    }

    return <div className="text-black rounded-xl max-h-100 p-6 mb-5 w-2/5 max-md:w-5/6 max-md:mx-auto bg-gray-100">
        <h1 className="text-2xl max-md:text-lg font-bold">Support {toTitleCase(user?.username)}</h1>

        <form onSubmit={handleSupport}>
            <input type="number" ref={amountRef} placeholder="Amount in USD" className="my-2 w-full bg-slate-200 py-3 text-sm px-3 rounded-lg outline-[#fc0140]" required/>
        
            <input type="text" ref={nameRef} placeholder="Name" className="my-2 w-full bg-slate-200 py-3 text-sm px-3 rounded-lg outline-[#fc0140]" required/>
        
            <textarea placeholder="Say something nice" ref={messageRef} className="my-2 w-full bg-slate-200 py-3 text-sm px-3 rounded-lg outline-[#fc0140]" rows={4}/>
        
            <div className="flex items-center">
                <input type="checkbox" ref={makesecretRef} className="mr-2 accent-[#fc0140]" />
                <label>Make this message private</label>
            </div>

            <input type="submit" value={"Support"} className="my-2 w-full bg-[#fc0140] text-white cursor-pointer py-3 hover:opacity-80 text-sm px-3 rounded-lg"/>
        </form>
    </div>
}