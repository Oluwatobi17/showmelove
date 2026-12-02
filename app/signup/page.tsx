import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import SignupForm from "../components/SignupForm";

export const metadata: Metadata = {
  title: "Signup | Show Me Love",
  description: "Start getting support and love from your audience",
};

export default function Signup() {
    return <>
        <Navbar />

        <SignupForm />
    </>
}	
