'use client'
import * as React from "react";
import { HeroUIProvider } from "@heroui/react";

function LayoutUIProvider({ children }: { children: React.ReactNode }) {
    return ( 
        <HeroUIProvider>
            {children}
        </HeroUIProvider>
     );
}

export default LayoutUIProvider;