"use server";
export default async function ProfilePage({ params }:any ) {
   const { slugId :data} = await params;
   console.log("Data from slugId:", data);
    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <h1 className="text-2xl font-bold mb-4">Profile Page</h1>
            <p className="text-lg">User ID: {data}</p>
        </div>
    );
}