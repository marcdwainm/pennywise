"use client"

// REACT
import { useState } from "react"

// SHADCN
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/toggle-group"

// ICONS
import { Grid2x2, List } from "lucide-react"

// COMPONENTS
import { WalletCards } from "@/components/custom/wallet-card/WalletCards"

export function WalletsSection(){

    const [view, setView] = useState('grid')

    const handleViewChange = (value:string) => {
        setView(value)
    }

    return <section className="flex flex-col gap-3">
        <div className="flex justify-between items-center">
            <p className="text-muted-foreground text-md">Wallets</p>
            <ToggleGroup variant="outline" type="single" value={view} onValueChange={handleViewChange}>
                <ToggleGroupItem value="grid">
                    <Grid2x2 className="h-4 w-4" />
                </ToggleGroupItem>
                <ToggleGroupItem value="list">
                    <List className="h-4 w-4" />
                </ToggleGroupItem>
            </ToggleGroup>
        </div>
        <WalletCards view={view}/>
    </section>
}