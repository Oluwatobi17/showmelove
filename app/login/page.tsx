import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import LoginForm from "../components/Login";

export const metadata: Metadata = {
  title: "Login | Show Me Love",
  description: "See how much love and support you have gotten so far",
};

export default function Login() {
    return <>
        <Navbar />

        <LoginForm />
    </>
}	
