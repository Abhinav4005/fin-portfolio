import { NextResponse } from "next/server";
import { logger } from "@/lib/logger";

export async function POST(){
    logger.info("User logged out successfully");

    const response = NextResponse.redirect(
        new URL("/login", process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
        { status: 302 }
    );

    response.cookies.set("auth-token", "", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        expires: new Date(0),
        path: "/",
    });

    return response;
}