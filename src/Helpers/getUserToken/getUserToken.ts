// Helpers/getUserToken/getUserToken.ts
"use server"

import { decode } from "next-auth/jwt"
import { cookies } from "next/headers"

export async function getUserToken() {
    const x = (await cookies()).get('next-auth.session-token')?.value
    const accessToken = await decode({ token: x, secret: process.env.NEXTAUTH_SECRET! });
    return accessToken?.token}
    export async function ChangePasswordform(
        currentPassword: string,
        password: string,
        rePassword: string
    ) {
        try {
            const accessToken = await getUserToken();


            const res = await fetch(
                `https://ecommerce.routemisr.com/api/v1/users/changeMyPassword`,
                {
                    method: "PUT",
                    headers: {
                        token: accessToken + '',
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ currentPassword, password, rePassword }),
                }
            );
            const data = await res.json();
            return data
        } catch (err) {
            console.error("Error in ChangePasswordform:", err);
            return { status: "error", message: "Failed to change password" };
        }
    }

