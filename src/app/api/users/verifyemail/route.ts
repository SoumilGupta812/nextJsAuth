import { connect } from "@/dbConfig/dbConfig";
import User from "@/models/userModel";
import { NextResponse, NextRequest } from "next/server";
connect();
export async function POST(request: NextRequest) {
  try {
    const { token } = await request.json();
    console.log("Received token:", token);
    const user = await User.findOne({
      verifyToken: token,
      verifyTokenExpiry: { $gt: new Date() },
    });

    if (!user) {
      return NextResponse.json({ message: "Invalid token" }, { status: 400 });
    }
    console.log("User found for token:", user);

    user.isVerified = true;
    user.verifyToken = null;
    user.verifyTokenExpiry = null;

    await user.save();
    return NextResponse.json(
      { message: "Email verified successfully", success: true },
      { status: 200 },
    );
  } catch (error: any) {
    console.error("Error during email verification:", error);
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
