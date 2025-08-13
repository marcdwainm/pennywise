// REACT
import { ReactNode } from "react";

type PageWrapperProps = {
    children: ReactNode;
};

export function PageWrapper({ children }: PageWrapperProps) {
    return (
        <div className="flex flex-col gap-4 p-5 md:gap-6 md:p-10">
            {children}
        </div>
    )
}