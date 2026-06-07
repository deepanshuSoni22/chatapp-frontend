import { PropsWithChildren, useState } from "react";
import {
    QueryClient,
    QueryClientProvider
} from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "../features/auth/context/AuthContext";

export function AppProviders({
    children
}: PropsWithChildren) {

    const [queryClient] = useState(
        () =>
            new QueryClient({
                defaultOptions: {
                    queries: {
                        refetchOnWindowFocus: false,
                        retry: 1
                    }
                }
            })
    );

    return (
        <QueryClientProvider client={queryClient}>
            <BrowserRouter>
                <AuthProvider queryClient={queryClient}>
                    {children}
                </AuthProvider>
            </BrowserRouter>
        </QueryClientProvider>
    );
}
