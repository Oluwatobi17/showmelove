'use client';

import { IoCloseOutline, IoCheckmarkSharp } from "react-icons/io5";
import { FaCreditCard } from "react-icons/fa";
import { FaBitcoin } from "react-icons/fa";
import { FaRegCopy } from "react-icons/fa6";
import axios from "axios";
import { useEffect, useState, useRef } from "react";
import { apiUrl } from "../api";
import MessageInfo from "./MessageInfo";

interface CurrencyType{
    min_amount: number;
    max_amount: number;
    currency: string;
}

interface CreatorDetailsType {
  creator: string;
  amount: number;
  benefactor: string;
  message: string;
  make_secret: boolean;
}

interface CryptoPaymentDetailsType {
  pay_address: string;
  pay_amount: number;
  price_amount: number;
  network: string;
  pay_currency: string;
  order_description: string;
  ipn_callback_url: string;
}

export default function PaymentPanel({ showThankYou, closePaymentPanel }: { showThankYou: () => void; closePaymentPanel:()=>void }){
    const api_key = process.env.NEXT_PUBLIC_NOWPAYMENT_API_KEY;
    const [message, setMessage] = useState({type:"error", msg:""});
    const [paymentSelected, setPaymentSelected] = useState('Card');
    const [creatorDetails, setCreatorDetails] = useState<CreatorDetailsType | null>();
    const [cryptoCurrencies, setCryptoCurrencies] = useState([]);
    const [cryptoPaymentDetails, setCryptoPaymentDetails] = useState<CryptoPaymentDetailsType>();
    const [IsLoading, setIsLoading] = useState(false);
    const [IsLoadingCurrencies, setIsLoadingCurrencies] = useState(false);
    const [copySwitch, setCopySwitch] = useState(false);
    const [cryptoStage, setCryptoStage] = useState(1);
    const [minCryptoAmount, setMinCryptoAmount] = useState(10.2);
    const cryptoCurrencyRef = useRef<HTMLSelectElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);

    const GetMinCryptoCurrency = async () =>{
        if(cryptoCurrencyRef?.current?.value){
            try {
                const res = await axios.get(`https://api.nowpayments.io/v1/min-amount?currency_from=${cryptoCurrencyRef?.current?.value}&currency_to=usdttrc20&fiat_equivalent=usd&is_fixed_rate=False&is_fee_paid_by_user=True`,{
                    headers: {
                        "x-api-key": api_key
                    }
                })
                
                if(res?.data?.fiat_equivalent) setMinCryptoAmount(+(+res?.data?.fiat_equivalent + 0.01).toFixed(2));
            } catch (error) {
                console.log(error);
            }
        }
    }

    const handlePaymentSelection = async (selected:string) =>{
        setPaymentSelected(selected);
        GetMinCryptoCurrency();

        if(selected=='Crypto' && cryptoCurrencies.length==0){
            setIsLoadingCurrencies(true);
            GetMinCryptoCurrency();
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
        const info = localStorage.getItem('supportInfo') || "";
        const details = JSON.parse(info);
        setCreatorDetails(details);
    }, []);

    const handlePaystackPayment = async () => {
        setIsLoading(true);

        if(creatorDetails!=null){
            try {
                const res = await axios.get(`https://api.frankfurter.dev/v2/rate/usd/ngn`)
                
                if(res.status==200 || res.status==201){
                    const exchange_rate = res?.data?.rate;

                    const PaystackPop = (await import('@paystack/inline-js')).default;
                    const popup = new PaystackPop();

                    popup.newTransaction({
                    key: process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY!,
                    email: emailRef?.current?.value || "",
                    // currency: 'USD',
                    amount: Math.round((+creatorDetails?.amount) *exchange_rate* 100), // Convert NGN to kobo
                    metadata: {
                        // custom_fields: [{...creatorDetails, 'amount':(+creatorDetails?.amount)*exchange_rate}],
                        custom_fields: [{display_name:'amount',variable_name:'amount',value:(+creatorDetails?.amount)*exchange_rate},
                            {display_name: 'creator',variable_name:'creator',value:creatorDetails?.creator},
                            {display_name: 'message',variable_name:'message',value:creatorDetails?.message},
                            {display_name: 'benefactor',variable_name:'benefactor',value:creatorDetails?.benefactor},
                            {display_name: 'make_secret',variable_name:'make_secret',value:Number(creatorDetails?.make_secret)},
                        ],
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
                }
            } catch (error) {
                setIsLoading(false);
                // console.log({...error});
                return;
                // setShowError(true);
            }
        }
    };

    const handleMakePayment = async () =>{
        if(paymentSelected=='Crypto' && creatorDetails){
            const datas = {
                "price_amount": +creatorDetails?.amount,
                "price_currency": "usd",
                "pay_currency": cryptoCurrencyRef?.current?.value,
                "order_description": JSON.stringify(creatorDetails),
                "ipn_callback_url": `${apiUrl}/api/support/crypto/`,
                "is_fee_paid_by_user": true,
            }

            if(cryptoStage==1){
                if(datas.price_amount<minCryptoAmount){
                    setMessage({type:"error", msg:"Minimum for this currency is $"+ minCryptoAmount});
                    return;
                }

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
                    if (axios.isAxiosError(error)) {
                        let msg = error?.response?.data?.message;
                        if(msg=="amountTo is too small"){
                            GetMinCryptoCurrency();
                            msg = "Minimum for this currency is $"+ minCryptoAmount;
                        }
                        
                        if(msg!=undefined) setMessage({type:"error", msg:msg});
                    }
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

    return <div className="text-black tw-modal-scroll-container fixed inset-0 z-10 w-screen overflow-y-auto">
        <div onClick={closePaymentPanel} className="relative bg-gray-900 opacity-10 z-11 w-full h-screen top-0 left-0"></div>
        {message.msg!="" && <MessageInfo type={message.type} message={message.msg} onClose={()=>setMessage({type:"",msg:""})} />}
                
        <div className="absolute top-[10%] modal-content-wrapper z-12 w-full flex justify-center items-center overflow-y-auto xs:items-end">
            <div className="min-h-full tw-modal-content relative m-auto my-5 tw-active-modal xs:my-0 xs:w-full">
                <div className="w-122.5 max-md:w-90 bg-white rounded-3xl mt-5 xs:w-full xs:pt-8 xs:rounded-b-none xs:mt-20 p-8 px-6 xs:p-4 transition duration-500 max-md:border-1 max-md:border-gray-100 max-md:shadow">
                    <div className="flex justify-end">
                        <IoCloseOutline onClick={closePaymentPanel} className="cursor-pointer"/>
                    </div>

                    <div className="text-center">
                        <h3 className="text-lg">Support <span className="font-bold">{toTitleCase(creatorDetails?.creator || "")}</span></h3>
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

                            <p className="text-xs text-[#fc0140] text-center">Kindly note that you will be charged in NGN</p>
                        </div>
                    }

                    {paymentSelected=='Crypto' &&
                        <div className="transition duraction-500">
                            {IsLoadingCurrencies?"Loading...":(
                            <>
                                <select onChange={GetMinCryptoCurrency} ref={cryptoCurrencyRef} className="w-full border-1 border-gray-200 p-3 my-3 mb-1 rounded-sm outline-none">
                                    {/* <option value="usdttrc20">USDT TRC20</option>
                                    <option value="usdterc20">USDT ERC20</option>
                                    <option value="btc">BTC</option> */}

                                    {cryptoCurrencies.map((currency:CurrencyType) =>
                                        (<option key={currency.currency} value={currency.currency}>{currency.currency.toUpperCase()}</option>)
                                    )}
                                </select>
                                
                                {creatorDetails && ((+creatorDetails?.amount) < minCryptoAmount &&
                                    <p className="text-red-500 text-xs">Minimum: ${minCryptoAmount}</p>
                                )}
                            </>
                        )}
                        </div>
                    }

                    {cryptoPaymentDetails!=null && paymentSelected=="Crypto" &&
                        <div>
                            <h5 className="font-semibold text-sm my-2">Address: {cryptoPaymentDetails?.pay_address}

                                {copySwitch==false && <FaRegCopy className="cursor-pointer inline ml-1" onClick={()=> {
                                    copyToClipboard(cryptoPaymentDetails?.pay_address || "");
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