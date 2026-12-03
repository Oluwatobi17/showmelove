import Image from "next/image";
import BannerImg from "../../public/login-bg2.jpg";

export default function ProfileForm(){
    return <div className="mx-auto my-5 w-3/9 max-md:relative max-md:left-8 max-md:w-6/9 max-lg:w-5/9">
        <h1 className="text-3xl max-md:text-lg font-bold text-center">Your Profile</h1>

        <form>
            <input type="email" placeholder="Email" className="my-2 w-full bg-slate-100 py-3 text-sm px-3 rounded-lg outline-[#fc0140]"/>
            
            <input type="text" placeholder="Username" className="my-2 w-full bg-slate-100 py-3 text-sm px-3 rounded-lg outline-[#fc0140]"/>
        
            <input type="password" placeholder="Old Password" className="my-2 w-full bg-slate-100 py-3 text-sm px-3 rounded-lg outline-[#fc0140]"/>

            <input type="password" placeholder="New Password" className="my-2 w-full bg-slate-100 py-3 text-sm px-3 rounded-lg outline-[#fc0140]"/>

            <input type="password" placeholder="Confirm Password" className="my-2 w-full bg-slate-100 py-3 text-sm px-3 rounded-lg outline-[#fc0140]"/>
        
            <input type="submit" value={"Update Password"} className="my-2 w-full bg-[#fc0140] text-white cursor-pointer py-3 hover:opacity-80 text-sm px-3 rounded-lg"/>
        </form>
    </div>
}