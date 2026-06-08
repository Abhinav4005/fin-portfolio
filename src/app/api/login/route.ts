import { NextRequest, NextResponse } from "next/server";
import { validateCredentials } from "@/lib/auth";
import { generateToken } from "@/lib/token";
import { logger } from "@/lib/logger";

export async function POST(req: NextRequest) {
    try {
        const { email, password } = await req.json();

        if (!email || !password) {
            logger.error("Login attempt failed: Missing email or password");
            return NextResponse.json({
                success: false,
                message: "Email and password are required"
            }, { status: 400 })
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            logger.error("Login attempt failed: Malformed email", email);
            return NextResponse.json({
                success: false,
                message: "Please enter a valid email address"
            }, { status: 400 })
        }

        if (password.length < 6) {
            logger.error("Login attempt failed: Password too short", email);
            return NextResponse.json({
                success: false,
                message: "Password must be at least 6 characters"
            }, { status: 400 })
        }

        const isValid = validateCredentials(email, password)

        if (!isValid) {
            logger.error("Login attempt failed: Invalid credentials for", email)
            return NextResponse.json({
                success: false,
                message: "Invalid email or password"
            }, { status: 401 });
        }

        const token = generateToken(email);

        logger.info("Login success", email);
        const response = NextResponse.json({
            success: true,
            message: "Login successfully"
        });

        response.cookies.set('auth-token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 60 * 60,
            path: '/'
        });

        return response
    } catch (error) {
        logger.error("Login Error: ", error);
        return NextResponse.json({
            success: false,
            message: 'Internal server error'
        }, { status: 500 })
    }
}