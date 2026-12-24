import DasbhboardNav from "@/app/components/DashboardNav"
import SideNav from "@/app/components/SideNav"
import WithdrawForm from "@/app/components/WithdrawForm"

export default function Withdraw(){
    return <>
        <DasbhboardNav />

        <SideNav page="withdraw" />

        <WithdrawForm />
    </>
}