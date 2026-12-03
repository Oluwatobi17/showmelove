export default function WithdrawOption({method,extra}: {method:string; extra:string}){
    return <div className="my-5 max-md:my-3 w-full border-1 border-gray-200 hover:border-gray-500 hover:cursor-pointer p-3 rounded-lg">
        <h4 className="text-lg font-semibold">{method}</h4>

        <p className="text-sm text-gray-500">{extra}</p>
    </div>
}