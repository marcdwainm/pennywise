"use client"

// NEXTJS
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes"

// SHADCN
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from"@/components/ui/sidebar"
import { Toggle } from "@/components/ui/toggle"

// CONSTANTS
import { NAV_CONSTANTS } from "@/utils/NavConstants"

// ICONS
import { Moon, Sun } from "lucide-react"

export function SiteHeader() {

    // THEME
    const { setTheme } = useTheme()

    // NAVIGATION
    const pathname = usePathname()
    const currentNav = NAV_CONSTANTS.find((item) => item.url === pathname)

    return (
        <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
            <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6 p-3">
                <SidebarTrigger className="-ml-1" />
                <Separator
                    orientation="vertical"
                    className="mx-2 data-[orientation=vertical]:h-4"
                />
                <h1 className="text-base font-medium">{currentNav?.label ?? "Page Title"}</h1>
                <div className="ml-auto flex items-center gap-2">
                    <Toggle onClick={() => setTheme((mode) => "light" === mode ? "dark" : "light")}><Moon /></Toggle>
                </div>
            </div>
        </header>
    )
}
