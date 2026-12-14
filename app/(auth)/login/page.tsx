import React from "react";
import ReviewCard from "@/module/auth/components/login-ui";
import { requireUnAuth } from "@/module/auth/utils/auth-utls";
const LoginPage= async() => {
    await requireUnAuth()
    return (
        <ReviewCard/>
    )
}

export default LoginPage