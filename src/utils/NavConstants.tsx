import { ChartNoAxesCombined, Banknote, ChartPie, Flag, HandCoins, ClipboardClock, CircleUserRound, Settings, Info } from "lucide-react"

export const NAV_CONSTANTS = [{
    "url": "/dashboard",
    "label": "Dashboard",
    "icon": ChartNoAxesCombined
},{
    "url": "/transactions",
    "label": "Transactions",
    "icon": Banknote
},{
    "url": "/budgets",
    "label": "Budgets",
    "icon": ChartPie
},{
    "url": "/goals",
    "label": "Goals",
    "icon": Flag
},{
    "url": "/debts",
    "label": "Debts",
    "icon": HandCoins
},{
    "url": "/logs",
    "label": "Logs",
    "icon": ClipboardClock
},{
    "url": "/about",
    "label": "About",
    "icon": Info
}]

export const NAV_FOOTER_CONSTANTS = [{
    "url": "/account",
    "label": "Account"
},{
    "url": "/settings",
    "label": "Settings"
},{
    "url": "/login",
    "label": "Sign out"
}]