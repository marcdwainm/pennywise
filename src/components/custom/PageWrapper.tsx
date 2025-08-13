// REACT
import { ReactNode } from "react";

type PageWrapperProps = {
    children: ReactNode;
};

export function PageWrapper({ children }: PageWrapperProps) {
    return (
        <div className="flex flex-col gap-4 p-10 md:gap-6 md:p-15">
            {children}
        </div>
    )
}