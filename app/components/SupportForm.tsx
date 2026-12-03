export default function SupportForm(){
    return <div className="rounded-xl max-h-100 p-6 mb-5 w-2/5 max-md:w-5/6 max-md:mx-auto bg-gray-100">
        <h1 className="text-2xl max-md:text-lg font-bold">Support Nelson</h1>

        <form>
            <input type="number" placeholder="Amount in USD" className="my-2 w-full bg-slate-200 py-3 text-sm px-3 rounded-lg outline-[#fc0140]"/>
        
            <input type="text" placeholder="Name" className="my-2 w-full bg-slate-200 py-3 text-sm px-3 rounded-lg outline-[#fc0140]"/>
        
            
            <textarea placeholder="Say something nice" className="my-2 w-full bg-slate-200 py-3 text-sm px-3 rounded-lg outline-[#fc0140]" rows={4} />
        
            <div className="flex items-center">
                <input type="checkbox" className="mr-2 accent-[#fc0140]" />
                <label>Make this message private</label>
            </div>

            <input type="submit" value={"Support"} className="my-2 w-full bg-[#fc0140] text-white cursor-pointer py-3 hover:opacity-80 text-sm px-3 rounded-lg"/>
        </form>
    </div>
}