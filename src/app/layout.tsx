import type { Metadata } from "next";
import "./globals.css";

// SHADCN UI
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider"

export const metadata: Metadata = {
	title: "Pennywise",
	description: "Your all-in-one personal finance app",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body>
				<ThemeProvider
					attribute="class"
					defaultTheme="light"
					enableSystem
					disableTransitionOnChange
				>
				<SidebarProvider>
					<AppSidebar variant="inset"/>
					<SidebarInset className="overflow-hidden">
						<SiteHeader />
						<main>
							{children}
						</main>
					</SidebarInset>
				</SidebarProvider>
				</ThemeProvider>
			</body>
		</html>
	);
}
