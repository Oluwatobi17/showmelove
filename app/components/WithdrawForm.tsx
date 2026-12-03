import WithdrawOption from "./WithdrawOption"

export default function WithdrawForm(){
    return <div className="sticky mr-3 max-md:mr-1 top-20 max-md:top-17 p-3 max-md:p-1 left-[20%] max-lg:left-[27%] max-md:left-[18%] w-7/9 max-lg:max-w-8/9 max-md:w-8/10">
        <div>
            <h2 className="text-3xl max-md:text-xl font-bold">Withdraw</h2>

            <WithdrawOption method={"Crypto"} extra={"Receive fund into any crypto wallet"} />

            <WithdrawOption method={"Bank Transfer"} extra={"Receive fund through wire transfer"} />
        </div>
    </div>
}