import { ChartNoAxesCombined, Banknote, ChartPie, Flag, HandCoins, ClipboardClock, CircleUserRound, Settings, Info, LogOut } from "lucide-react"

export const NAV_CONSTANTS = [{
    "url": "/dashboard",
    "label": "Dashboard",
    "icon": ChartNoAxesCombined,
    "isFooterNav": false
},{
    "url": "/transactions",
    "label": "Transactions",
    "icon": Banknote,
    "isFooterNav": false
},{
    "url": "/budgets",
    "label": "Budgets",
    "icon": ChartPie,
    "isFooterNav": false
},{
    "url": "/goals",
    "label": "Goals",
    "icon": Flag,
    "isFooterNav": false
},{
    "url": "/debts",
    "label": "Debts",
    "icon": HandCoins,
    "isFooterNav": false
},{
    "url": "/logs",
    "label": "Logs",
    "icon": ClipboardClock,
    "isFooterNav": false
},{
    "url": "/about",
    "label": "About",
    "icon": Info,
    "isFooterNav": false
},{
    "url": "/account",
    "label": "Account",
    "icon": CircleUserRound,
    "isFooterNav": true
},{
    "url": "/settings",
    "label": "Settings",
    "icon": Settings,
    "isFooterNav": true
},{
    "url": "/login",
    "label": "Sign out",
    "icon": LogOut,
    "isFooterNav": true
}]