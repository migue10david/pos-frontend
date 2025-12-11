import { Store } from "lucide-react"
import SidebarLinks from "./SidebarLinks"
import { getSession } from "@/lib/session"
import Link from "next/link"

export async function Sidebar() {
  const session = await getSession()
  return (
    <div className="flex h-full w-64 flex-col border-r bg-sidebar text-sidebar-foreground">
      <div className="flex h-16 items-center gap-2 border-b px-6">
        <Store className="h-6 w-6 text-primary" />
        <span className="text-lg font-bold">Mi Negocio</span>
      </div>
      <SidebarLinks/>
      <div className="border-t p-4">
        {session?.user ? (
          <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-primary/20" />
          <div className="text-sm">
            <p className="font-medium">{session.user.name}</p>
            <p className="text-xs text-muted-foreground">{session.user.role}</p>
          </div>
        </div>
        ): (
          <div className="flex items-center gap-3">
            <Link href="/auth/login" className="text-sm font-medium text-primary hover:underline">Iniciar Sesión</Link>
            <Link href="/register" className="text-sm font-medium text-primary hover:underline">Registrarse</Link>
          </div>
        )}
      </div>
    </div>
  )
}
