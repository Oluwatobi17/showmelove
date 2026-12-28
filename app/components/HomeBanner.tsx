import Image from "next/image";
import { GiCoffeeCup } from "react-icons/gi";
import BannerImg from "../../public/Show Me Love Creator Support Banner.png";

export default function HomeBanner(){
    return <div className="w-full min-h-96 my-2 ">
        <Image alt="" src={BannerImg} fill className="w-full my-18 max-md:my-12 max-h-120 object-cover object-center -z-10" />

        <div className="ml-10 max-md:ml-5">
            <h1 className="text-black font-bold text-6xl max-md:text-4xl mt-15 max-md:mt-5">Show Me <span className="special">Love</span></h1>
            <h1 className="text-black font-bold text-6xl max-md:text-4xl">for the Content</h1>
            <h1 className="text-black font-bold text-6xl max-md:text-4xl">You Enjoy!</h1>

            <p className="text-gray-500 mt-5 font-semibold w-[500px] max-md:w-[240px] max-md:text-gray-700">Support your favorite creators with a coffee,
                 a tip, or a kind gesture. Every support means a lot!
            </p>
        </div>

        <div className="ml-10 mt-10">
            <a href="/signup" className="shadow shadow-lg flex items-center w-[170px] primary py-2 px-5 rounded-full font-xs font-semibold">
            <GiCoffeeCup className="mr-2" /> Join Creators
            </a>
        </div>
    </div>
}