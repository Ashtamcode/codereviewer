import React, { Suspense } from "react";
import ReviewCard from "@/module/auth/components/login-ui";
import { requireUnAuth } from "@/module/auth/utils/auth-utls";

const LoginContent = async () => {
    await requireUnAuth()
    return (
        <ReviewCard/>
    )
}

const LoginPage = () => {
    return (
        <Suspense fallback={null}>
            <LoginContent/>
        </Suspense>
    )
}

export default LoginPage
