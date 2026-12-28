import Image from "next/image"
import { CiCircleCheck } from "react-icons/ci";
import ShowingLove from '../../public/Show Me Love Creator Support Banner.png';
import ShowingLove2 from '../../public/showmelove_design.png';
import ShowingLove3 from '../../public/showmelove_design2.png';

export default function HomeBody(){
    return <div className="bg-[#fef4f8]">
        <div className="info-card">
            <h5 className="uppercase text-sm font-semibold text-gray-400 mb-5">Support</h5>

            <h1 className="text-black text-5xl max-lg:text-3xl max-md:text-lg font-bold">
                Give your audience an easy way to show you love!
            </h1>

            <p className="text-gray-800 mt-5 text-xl max-md:text-sm max-md:mt-2">
                Show Me Love a Coffee makes supporting fun and easy. In just a couple of taps, 
                your fans can support and show you love and leave appreciation message.</p>
        
            <Image className="w-full" src={ShowingLove2} alt="Showing Love" />
        </div>

        <div className="info-card">
            <h5 className="uppercase text-sm font-semibold text-gray-400 mb-5">Post, Audio, Email</h5>

            <h1 className="text-black text-5xl max-lg:text-3xl max-md:text-lg font-bold">
                Publish your best work
            </h1>

            <p className="text-gray-800 mt-5 text-xl max-md:text-sm max-md:mt-2">
                Show Me Love makes it easy for your lovers, fans and supporters to show you love and support in their own way. 
                Create an account, share your link and start getting supports doing what you love to do best.    
            </p>
        
            <Image className="w-full" src={ShowingLove3} alt="Showing Love" />
        </div>

        <div className="info-card2">
            {/* <h5 className="uppercase text-sm font-semibold text-gray-400 mb-5">Post, Audio, Email</h5> */}

            <h1 className="text-black text-5xl max-lg:text-3xl max-md:text-lg font-bold mb-10 text-center">
                Designed for creators, <span className="text-gray-600 block">not for businesses.</span>
            </h1>

            <div className="text-black grid grid-cols-2 gap-x-5 gap-y-5 max-md:grid-cols-1">
                <div className="min-h-25 flex flex-shrink-0 justify-start items-start max-md:border-b border-b-slate-100">
                    {/* <CiCircleCheck className="w-2/5 h-10 mx-0 items-start"/> */}
                    
                    <p>We don't call them "customers" or transactions. They are your supporters.</p>
                </div>

                <div className="min-h-25 flex flex-shrink-0 justify-start items-start max-md:border-b border-b-slate-100">
                    {/* <CiCircleCheck className="w-2/5 h-10 mx-0 items-start"/> */}
                    
                    <p>You have 100% ownership of your supporters. We never email them, and you can export the list any time you like.</p>
                </div>

                <div className="min-h-25 flex flex-shrink-0 justify-start items-start max-md:border-b border-b-slate-100">
                    {/* <CiCircleCheck className="w-2/5 h-10 mx-0 items-start"/> */}
                    
                    <p>You get to talk to a human for help, or if you just like some advice to hit the ground running.</p>
                </div>

                <div className="min-h-25 flex flex-shrink-0 justify-start items-start max-md:border-b border-b-slate-100">
                    {/* <CiCircleCheck className="w-2/5 h-10 mx-0 items-start"/> */}
                    
                    <p>You get paid instantly once the support payment is completed. No more hours of delays.</p>
                    {/* <p>You get paid instantly to your bank account. No more 30-day delays.</p> */}
                </div>
            </div>
        </div>
    </div>
}