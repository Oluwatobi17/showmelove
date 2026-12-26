'use client';

import { IoCloseOutline, IoCheckmarkSharp } from "react-icons/io5";
import { FaCreditCard } from "react-icons/fa";
import { FaBitcoin } from "react-icons/fa";
import { FaRegCopy } from "react-icons/fa6";
import axios from "axios";
import { useEffect, useState, useRef } from "react";
import { apiUrl } from "../api";

interface CurrencyType{
    min_amount: number;
    max_amount: number;
    currency: string;
}

// interface PayButtonProps {
//   email: string;
//   amountInNaira: number;
// }

export default function PaymentPanel({ showThankYou, closePaymentPanel }: { showThankYou: () => void; closePaymentPanel:()=>void }){
    const api_key = process.env.NEXT_PUBLIC_NOWPAYMENT_API_KEY;
    const [paymentSelected, setPaymentSelected] = useState('Card');
    const [creatorDetails, setCreatorDetails] = useState();
    const [cryptoCurrencies, setCryptoCurrencies] = useState([]);
    const [cryptoPaymentDetails, setCryptoPaymentDetails] = useState();
    const [IsLoading, setIsLoading] = useState(false);
    const [IsLoadingCurrencies, setIsLoadingCurrencies] = useState(false);
    const [copySwitch, setCopySwitch] = useState(false);
    const [cryptoStage, setCryptoStage] = useState(1);
    const cryptoCurrencyRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);

    const handlePaymentSelection = async (selected:string) =>{
        setPaymentSelected(selected);

        if(selected=='Crypto' && cryptoCurrencies.length==0){
            setIsLoadingCurrencies(true);
            try{
                
                const res = await axios.get('https://api.nowpayments.io/v1/currencies?fixed_rate=true',{
                    headers: {
                        "x-api-key": api_key,
                        "Content-Type": "application/json",
                    }
                })

                setCryptoCurrencies(res.data.currencies);
                setIsLoadingCurrencies(false);
            }catch (error){
                console.log(error);
            }
        }
    }

    useEffect(()=>{
        const details = JSON.parse(localStorage.getItem('supportInfo'));
        setCreatorDetails(details);
    }, []);

    const handlePaystackPayment = async () => {
        setIsLoading(true);
        
        const PaystackPop = (await import('@paystack/inline-js')).default;
        const popup = new PaystackPop();

        popup.newTransaction({
        key: process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY!,
        email: emailRef?.current?.value,
        // currency: 'USD',
        amount: Math.round((+creatorDetails?.amount) * 100), // Convert NGN to kobo
        metadata: {
            custom_fields: [creatorDetails],
        },
        onSuccess: (transaction) => {
            // console.log(transaction.reference);
            setIsLoading(false);
            showThankYou();

            setTimeout(()=>{
                window.location.reload();
            }, 3000);
        },
        onCancel: () => {
            // console.log('Payment popup closed');
            setIsLoading(false);
        },
        });
    };

    const handleMakePayment = async () =>{
        if(paymentSelected=='Crypto'){
            const datas = {
                "price_amount": +creatorDetails?.amount,
                "price_currency": "usd",
                "pay_currency": cryptoCurrencyRef?.current.value,
                "order_description": JSON.stringify(creatorDetails),
                "ipn_callback_url": `${apiUrl}/api/support/crypto/`,
                "is_fee_paid_by_user": true,
            }

            if(cryptoStage==1){
                setIsLoading(true);

                try {
                    const res = await axios.post(`https://api.nowpayments.io/v1/payment`, datas,{
                        headers: {
                            "x-api-key": api_key,
                            "Content-Type": "application/json",
                        }
                    })

                    setCryptoPaymentDetails(res.data);
                    setCryptoStage(2);
                    setIsLoading(false);
                } catch (error) {
                    setIsLoading(false);
                    console.log(error);
                    // setShowError(true);
                } 
            }else{
                showThankYou();
            }
        }
    }

    async function copyToClipboard(text:string) {
        try {
            await navigator.clipboard.writeText(text);
            
            setTimeout(()=>{
                setCopySwitch(false);
            }, 3000);
        } catch (err) {
            console.error('Failed to copy text: ', err);
        }
    }

    function toTitleCase(str:string) {
        if(typeof(str)!=='string') return;
        
        return str
            .toLowerCase()
            .split(' ')
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    }

    return <div className="tw-modal-scroll-container fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="modal-content-wrapper w-full flex justify-center items-center overflow-y-auto min-h-full xs:items-end">
            <div className="tw-modal-content relative m-auto my-5 tw-active-modal xs:my-0 xs:w-full">
                <div className="w-122.5 max-md:w-90 bg-white rounded-3xl mt-5 xs:w-full xs:pt-8 xs:rounded-b-none xs:mt-20 p-8 px-6 xs:p-4 transition duration-500 max-md:border-1 max-md:border-gray-100 max-md:shadow">
                    <div className="flex justify-end">
                        <IoCloseOutline onClick={closePaymentPanel} className="cursor-pointer"/>
                    </div>

                    <div className="text-center">
                        <h3 className="text-lg">Support <span className="font-bold">{toTitleCase(creatorDetails?.creator)}</span></h3>
                        <p className="text-sm text-gray-500">You'll be charged ${creatorDetails?.amount}</p>
                    </div>

                    <div className="py-8 text-dark/50 font-cr-regular text-xs tracking-widest flex items-center justify-center">
                        <span className="block w-full bg-greyE5 h-px"></span>

                        <span className="bg-white p-2 absolute text-xs text-gray-400">PAY WITH</span>
                    </div>

                    <div className="flex justify-between mb-2">
                        <div className={"border-1 hover:shadow transition duration-300 rounded-lg p-3 w-50 max-md:w-35 cursor-pointer spacing-1"+(paymentSelected=='Card' ? " border-black":" border-gray-200")} onClick={()=>handlePaymentSelection('Card')}>
                            <FaCreditCard />
                            <p className="text-xs font-semibold">Card</p>
                        </div>

                        <div className={"border-1 hover:shadow transition duration-300 rounded-lg p-3 w-50 max-md:w-35 cursor-pointer spacing-1"+(paymentSelected=='Crypto' ? " border-black":" border-gray-200")} onClick={()=>handlePaymentSelection('Crypto')}>
                            <FaBitcoin className="text-lime-500" />
                            <p className="text-xs font-semibold">Crypto</p>
                        </div>
                    </div>

                    {paymentSelected=='Card' &&
                        <div className="transition duraction-500">
                            <input ref={emailRef} placeholder="Enter your email" className="w-full border-1 my-3 border-gray-200 p-3 rounded-sm outline-none"/>
                        </div>
                    }

                    {paymentSelected=='Crypto' &&
                        <div className="transition duraction-500">
                            {IsLoadingCurrencies?"Loading...":(<select ref={cryptoCurrencyRef} className="w-full border-1 border-gray-200 p-3 my-3 rounded-sm outline-none">
                                {/* <option value="usdttrc20">USDT TRC20</option>
                                <option value="usdterc20">USDT ERC20</option>
                                <option value="btc">BTC</option> */}

                                {cryptoCurrencies.map((currency:CurrencyType) =>
                                    (<option key={currency.currency} value={currency.currency}>{currency.currency.toUpperCase()}</option>)
                                )}
                            </select>)}
                        </div>
                    }

                    {cryptoPaymentDetails!=null && paymentSelected=="Crypto" &&
                        <div>
                            <h5 className="font-semibold text-sm my-2">Address: {cryptoPaymentDetails?.pay_address}

                                {copySwitch==false && <FaRegCopy className="cursor-pointer inline ml-1" onClick={()=> {
                                    copyToClipboard(cryptoPaymentDetails?.pay_address);
                                    setCopySwitch(true);
                                }} title='Copy address Link'/>}

                                {copySwitch && <IoCheckmarkSharp className="cursor-pointer text-lime-500 inline ml-1" />}
                            </h5>
                            <h5 className="font-semibold text-sm my-2">Amount: {cryptoPaymentDetails?.pay_amount}</h5>
                            <h5 className="font-semibold text-sm my-2">Network: {cryptoPaymentDetails?.network?.toUpperCase()}</h5>
                        </div>
                     }

                    {paymentSelected=="Crypto" &&
                        <button onClick={handleMakePayment} disabled={IsLoading} className="w-full p-2 my-3 rounded-sm cursor-pointer text-white bg-[#fc0140]">{IsLoading?"Loading...":(cryptoStage==1?("Support with "+creatorDetails?.amount + " USD"):"I have made payment")}</button>
                    }

                    {paymentSelected=="Card" && 
                        <button onClick={handlePaystackPayment} disabled={IsLoading} className="w-full p-2 my-3 rounded-sm cursor-pointer text-white bg-[#fc0140]">{IsLoading?"Loading...":("Support with "+creatorDetails?.amount + " USD")}</button>
                    }
                </div>
            </div>
        </div>
    </div>
}