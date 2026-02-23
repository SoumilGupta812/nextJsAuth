"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
export default function VerifyEmail() {
    const [token, setToken] = useState("");
    const [error, setError] = useState(false);
    const [verified, setVerified] = useState(false);
    const verifyEmail = async () => {
        try {
            const response = await axios.post("/api/users/verifyemail", { token });
            setVerified(true);
        } catch (error) {
            setError(true);
        }
    };
    useEffect(() => {
        const urlToken = window.location.search.split("=")[1];
        setToken(urlToken || "");
    }, []);
    useEffect(() => {
        if (token.length > 0  ) {
            verifyEmail();
        }
}, [token]);


    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            {verified ? (
                <>
                <h1 className="text-2xl font-bold">Email Verified Successfully</h1>
                <Link href="/login" className="mt-4 text-blue-500 hover:underline">
                    Login
                </Link>
                </>
            ) : error ? (
                <h1 className="text-2xl font-bold text-red-500">Error Verifying Email</h1>
            ) : (
                <h1 className="text-2xl font-bold">Verifying Email...</h1>
            )}
        </div>
    );
}