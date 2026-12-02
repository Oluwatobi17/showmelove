import Image from "next/image";
import BannerImg from "../../public/login-bg2.jpg";
import Navbar from "../components/Navbar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reset Password | Show Me Love",
  description: "Change your ShowMeLove account password",
};

export default function ResetPassword(){
    return <>
        <Navbar />

        <div className="mx-auto my-10 w-3/9 max-md:w-8/9 max-lg:w-5/9">
            <Image alt="" src={BannerImg} fill className="w-full max-md:min-h-full my-18 max-md:my-12 max-h-120 object-cover bg-repeat bg-center -z-10" />

            <h1 className="text-3xl max-md:text-lg font-bold text-center">Reset Password</h1>

            <form>
                <input type="password" placeholder="New Password" className="my-2 w-full bg-slate-100 py-3 text-sm px-3 rounded-lg outline-[#fc0140]"/>
        
                <input type="password" placeholder="Confirm Password" className="my-2 w-full bg-slate-100 py-3 text-sm px-3 rounded-lg outline-[#fc0140]"/>
        
                <input type="submit" value={"Reset Password"} className="my-2 w-full bg-[#fc0140] text-white cursor-pointer py-3 hover:opacity-80 text-sm px-3 rounded-lg"/>

                <p className="text-center">Have an account? <a href="/login" className="text-[#fc0140]">Login</a></p>
            </form>
        </div>
    </>
}