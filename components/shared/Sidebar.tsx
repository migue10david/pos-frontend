import { Store } from "lucide-react"
import SidebarLinks from "./SidebarLinks"
import { getSession } from "@/lib/session"
import Link from "next/link"
import SignOutButton from "./SignOutButton"

export async function Sidebar() {
  const session = await getSession()
  return (
    <div className="flex h-full w-64 flex-col border-r bg-[#11191F] text-sidebar-foreground">
      <div className="flex h-16 items-center gap-2 px-6">
        <Store className="h-6 w-6 text-[#D1D5DB] " />
        <span className="text-lg font-bold text-[#D1D5DB] ">Mi Negocio</span>
      </div>
      <SidebarLinks/>
      <div className="p-4">
        {session?.user ? (
          <div className="flex items-center justify-between gap-3">
         <div className="flex items-center flex-row gap-3">
           <div className="h-8 w-8 rounded-full bg-[#FFFFFF]" />
          <div className="text-sm">
            <p className="font-medium text-[#D1D5DB] ">{session.user.name}</p>
            <p className="text-xs text-[#D1D5DB] ">{session.user.role}</p>
          </div>
         </div>
          <SignOutButton/>
        </div>
        ): (
          <div className="flex items-center gap-3">
            <Link href="/auth/login" className="text-sm font-medium text-[#D1D5DB]  hover:underline">Iniciar Sesión</Link>
            <Link href="/register" className="text-sm font-medium text-[#D1D5DB]  hover:underline">Registrarse</Link>
          </div>
        )}
      </div>
    </div>
  )
}
