'use client';

import { redirect } from 'next/navigation';
import { jwtDecode, type JwtPayload } from "jwt-decode";
import api from "../api";
import { REFRESH_TOKEN, ACCESS_TOKEN, USER_ID } from "../constants";
import { useState, useEffect, type ReactNode } from "react";
import Loading from './Loading';

interface CustomJwtPayload extends JwtPayload {
    id?: string | number;
}

interface AuthenticationProps {
    children: ReactNode;
}

export default function Authentication({ children }: AuthenticationProps) {
    const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null);

    const refreshToken = async (): Promise<void> => {
        const refresh = localStorage.getItem(REFRESH_TOKEN);
        try {
            const res = await api.post<{ access: string }>("/api/token/refresh/", {
                refresh,
            });
            if (res.status === 200) {
                localStorage.setItem(ACCESS_TOKEN, res.data.access);
                const decoded = jwtDecode<CustomJwtPayload>(res.data.access);
                if (decoded.id !== undefined) {
                    localStorage.setItem(USER_ID, String(decoded.id));
                }

                setIsAuthorized(true);
            } else {
                setIsAuthorized(false);
            }
        } catch (error) {
            console.log(error);
            setIsAuthorized(false);
        }
    };

    const auth = async (): Promise<void> => {
        const token = localStorage.getItem(ACCESS_TOKEN);
        if (!token) {
            setIsAuthorized(false);
            return;
        }
        const decoded = jwtDecode<JwtPayload>(token);
        const tokenExpiration = decoded.exp;
        const now = Date.now() / 1000;

        if (tokenExpiration !== undefined && tokenExpiration < now) {
            // await refreshToken();

            redirect('/login');
        } else {
            setIsAuthorized(true);
        }
    };

    useEffect(() => {
        auth().catch(() => setIsAuthorized(false));
    }, []);

    if (isAuthorized === null) {
        return <Loading />; //<div>Loading...</div>; // Replace with <Loading /> once imported
    }
    
    return isAuthorized ? <>{children}</> : redirect('/login');
}