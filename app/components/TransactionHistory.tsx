import Transaction from "./Transactions"

export default function TransactionHistory(){
    return <div className="overflow-x-scroll card min-w-6/9 max-lg:mx-2 max-md:mx-1">
        <h2 className="text-3xl font-bold mb-2 max-lg:text-2xl max-md:texl-xl">Transaction History</h2>

        <table className="custom-table">
            <thead className="border-b-1 border-slate-100 w-full">
                <tr className="max-lg:text-xs">
                    <th>Transaction Type</th>
                    <th>Date & Time</th>
                    <th>Status</th>
                    <th>Amount (USD)</th>
                </tr>
            </thead>
            
            <tbody>
                <Transaction />
                <Transaction />
                <Transaction />
                <Transaction />
                <Transaction />
                <Transaction />
                <Transaction />
                <Transaction />
                <Transaction />
                <Transaction />
                <Transaction />
                <Transaction />
                <Transaction />
                <Transaction />
                <Transaction />
                <Transaction />
                <Transaction />
                <Transaction />
            </tbody>
        </table>
    </div>
}