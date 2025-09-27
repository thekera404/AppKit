'use client'

import { wagmiAdapter, projectId } from "@/config"
import { createAppKit } from "@reown/appkit"
import { mainnet, base } from "@reown/appkit/networks";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React, {type ReactNode} from "react";
import { cookieToInitialState, WagmiProvider, type Config } from "wagmi";

const queryClient = new QueryClient();

if (!projectId) {
  throw new Error("Project ID is not defined");
}

const metadata = {
  name: "AppKit",
  description: "AppKit Example",
  url: "https://reown.com",
  icons: ["https://reown.com/favicon.ico"],
}

// Create the modal globally
export const modal = createAppKit({
    adapters: [wagmiAdapter],
    projectId,
    networks: [mainnet, base],
    defaultNetwork: mainnet,
    metadata,
    features: {
      analytics: true,
    },
    themeMode: "dark",
})


function ContextProvider({ children,cookies }: { children: ReactNode; cookies: string | null}) {
    const initialState = cookieToInitialState(wagmiAdapter.wagmiConfig as Config, cookies);
    
    return (
    <WagmiProvider config={wagmiAdapter.wagmiConfig as Config} initialState={initialState}>
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    </WagmiProvider>
  );
}


export default ContextProvider;