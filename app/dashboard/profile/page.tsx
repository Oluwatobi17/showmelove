import DasbhboardNav from "@/app/components/DashboardNav"
import SideNav from "@/app/components/SideNav"
import ProfileForm from "@/app/components/ProfileForm"
import AboutCreator from "@/app/components/AboutCreator"

export default function Dashboard(){
    return <>
        <DasbhboardNav />

        <SideNav active="withdraw" />

        <AboutCreator />

        <ProfileForm />
    </>
}