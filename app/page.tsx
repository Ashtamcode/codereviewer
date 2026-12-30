import { requireAuth } from "@/module/auth/utils/auth-utls";
import { redirect } from "next/navigation";
import { Suspense } from "react";

async function HomeRedirect(): Promise<never> {
  await requireAuth()
  redirect("/dashboard")
}

export default function Home() {
  return (
    <Suspense fallback={null}>
      <HomeRedirect />
    </Suspense>
  )
}
