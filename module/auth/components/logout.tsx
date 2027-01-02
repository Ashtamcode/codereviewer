"use client";
import React from 'react'
import { signOut } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';

const Logout = ({ children, onClick, ...props }: React.ComponentProps<"span">) => {
    const router = useRouter();
    return (
        <span {...props} onClick={(event) => {
            onClick?.(event)
            signOut({
                fetchOptions: {
                    onSuccess: () => {
                        router.push("/login")
                    }
                }
            })
        }}>
            {children}
        </span>
    )
}
export default Logout
