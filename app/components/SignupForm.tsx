import Image from "next/image";
import BannerImg from "../../public/login-bg2.jpg";

export default function SignupForm(){
    return <div className="mx-auto my-10 w-3/9 max-md:w-8/9 max-lg:w-5/9">
        <Image alt="" src={BannerImg} fill className="w-full max-md:min-h-full my-18 max-md:my-12 max-h-120 object-cover bg-repeat bg-center -z-10" />

        <h1 className="text-3xl max-md:text-lg font-bold text-center">Create an account</h1>

        <form>
            <input type="email" placeholder="Email" className="my-2 w-full bg-slate-100 py-3 text-sm px-3 rounded-lg outline-[#fc0140]"/>
            
            <input type="text" placeholder="Username" className="my-2 w-full bg-slate-100 py-3 text-sm px-3 rounded-lg outline-[#fc0140]"/>

            <textarea placeholder="Let people know what you do..." className="my-2 w-full bg-slate-100 py-3 text-sm px-3 rounded-lg outline-[#fc0140]" rows={4} />

            <input type="password" placeholder="Password" className="my-2 w-full bg-slate-100 py-3 text-sm px-3 rounded-lg outline-[#fc0140]"/>
        
            <input type="password" placeholder="Confirm Password" className="my-2 w-full bg-slate-100 py-3 text-sm px-3 rounded-lg outline-[#fc0140]"/>
        
            <input type="submit" value={"Sign Up"} className="my-2 w-full bg-[#fc0140] text-white cursor-pointer py-3 hover:opacity-80 text-sm px-3 rounded-lg"/>
        </form>
    </div>
}