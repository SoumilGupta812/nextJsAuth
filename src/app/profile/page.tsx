"use client";
import { useState } from "react";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
export default function ProfilePage() {
    const [data, setData] = useState(null);
    const router = useRouter();
    async function fetchData() {
        try {
            const response = await axios.get("/api/users/me");
            console.log("User data:", response);
            setData(response.data.data._id);
        } catch (error) {
            console.error("Error fetching user data:", error);
        }
    }
    async function logout() {
        try {
            await axios.get("/api/users/logout");
            toast.success("Logged out successfully");
            router.push("/login");
        } catch (error) {
            console.error("Error logging out:", error);
        }
    }
    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <h1 className="text-2xl font-bold mb-4">Profile Page</h1>
            <button
                onClick={fetchData}
                className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
            >
                Fetch User Data
            </button>
            <button
                onClick={logout}
                className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
            >
                Logout
            </button>
            {data && (
                <div className="mt-4">
                    <h2 className="text-xl font-semibold">User Information:</h2>
                    <Link href={`/profile/${data}`} className="text-blue-500 hover:underline">
                    <p>User ID: {data}</p>
                        
                    </Link>
                </div>
            )}
        </div>
    );
}