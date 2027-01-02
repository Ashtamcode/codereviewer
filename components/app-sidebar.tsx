"use client";
import React from 'react'
import { BookOpen, Settings, Moon, Sun, LogOut } from "lucide-react"
import { useTheme } from 'next-themes';
import { useSyncExternalStore } from "react"
import { FaGithub } from "react-icons/fa"
import { usePathname } from 'next/navigation';
import { useSession } from '@/lib/auth-client';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Link from "next/link"
import Logout from '@/module/auth/components/logout';

const subscribe = () => () => {}

export const AppSidebar = () => {

    const { resolvedTheme, setTheme } = useTheme();
    // false during server render and hydration, true afterwards
    const mounted = useSyncExternalStore(subscribe, () => true, () => false);
    const pathname = usePathname();
    const { setOpenMobile } = useSidebar();
    const { data: session } = useSession();

    const navigationItems = [
        {
            title: "Dashboard",
            url: "/dashboard",
            icon: BookOpen,
        },
        {
            title: "Repository",
            url: "/dashboard/repository",
            icon: FaGithub,
        },
        {
            title: "Reviews",
            url: "/dashboard/reviews",
            icon: BookOpen,
        },
        {
            title: "Subscription",
            url: "/dashboard/subscription",
            icon: BookOpen,
        },
        {
            title: "Settings",
            url: "/dashboard/settings",
            icon: Settings,
        }

    ]

    const isActive = (url: string) => {
        return pathname === url || (url !== "/dashboard" && pathname.startsWith(url + "/"))
    }

    if (!mounted || !session) return null
    const user = session.user;
    const userName = user.name || "GUEST"
    const userEmail = user.email || ""
    const userInitials = userName.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    const isDark = resolvedTheme === "dark"

    return (
        <Sidebar>
            <SidebarHeader className='border-b'>
                <div className='flex flex-col gap-4 px-2 py-6'>
                    <div className='flex items-center gap-4 px-3 py-4 rounded-lg bg-sidebar-accent/50 hover:bg-sidebar-accent/70 transition-colors'>
                        <div className='flex items-center justify-center w-12 h-12 rounded-lg bg-primary text-primary-foreground shrink-0'>
                            <FaGithub className="w-6 h-6" />

                        </div>
                        <div className='flex-1 min-w-0'>
                            <p className='text-xs font-semibold text-sidebar-foreground tracking-wide'>Connected Account</p>
                            <p className='text-sm font-medium text-sidebar-foreground/90'>@{userName}</p>
                        </div>

                    </div>

                </div>
            </SidebarHeader>

            <SidebarContent className='px-3 py-4'>
                <SidebarMenu className='gap-1'>
                    {navigationItems.map((item) => (
                        <SidebarMenuItem key={item.url}>
                            <SidebarMenuButton
                                className='h-10 gap-3 px-3'
                                isActive={isActive(item.url)}
                                render={<Link href={item.url} onClick={() => setOpenMobile(false)} />}
                            >
                                <item.icon />
                                <span>{item.title}</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarContent>

            <SidebarFooter className='border-t px-3 py-3'>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <DropdownMenu>
                            <DropdownMenuTrigger  render={<SidebarMenuButton size='lg' />}>
                                <Avatar>
                                    <AvatarImage src={user.image ?? undefined} alt={userName} />
                                    <AvatarFallback>{userInitials}</AvatarFallback>
                                </Avatar>
                                <div className='flex-1 min-w-0 text-left'>
                                    <p className='truncate text-sm font-medium'>{userName}</p>
                                    <p className='truncate text-xs text-muted-foreground'>{userEmail}</p>
                                </div>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent side='right' className="w-80 rounded-lg" align="end" sideOffset={8}>
                                <DropdownMenuItem onClick={() => setTheme(isDark ? "light" : "dark")}>
                                    {isDark ? <Sun /> : <Moon />}
                                    {isDark ? "Light mode" : "Dark mode"}
                                </DropdownMenuItem>
                                <DropdownMenuItem render={<Logout />}>
                                    <LogOut />
                                    Log out
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    )
}