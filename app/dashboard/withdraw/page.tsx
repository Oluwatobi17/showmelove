import DasbhboardNav from "@/app/components/DashboardNav"
import SideNav from "@/app/components/SideNav"
import WithdrawForm from "@/app/components/WithdrawForm"

export default function Dashboard(){
    return <>
        <DasbhboardNav />

        <SideNav active="withdraw" />

        <WithdrawForm />
    </>
}