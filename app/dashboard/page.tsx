import DasbhboardNav from "../components/DashboardNav"
import SideNav from "../components/SideNav"
import DashboardBody from "../components/DashboardBody"

export default function Dashboard(){
    return <>
        <DasbhboardNav />

        <SideNav active="dashboard" />

        <DashboardBody />
    </>
}