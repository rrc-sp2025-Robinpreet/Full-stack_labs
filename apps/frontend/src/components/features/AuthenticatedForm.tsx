import { Show, SignInButton } from "@clerk/react";
import type { ReactNode } from "react";

export function AuthenticatedForm({ children }: { children: ReactNode }) {
    return (
        <>
            <Show when="signed-in">
                {children}
            </Show>

            <Show when="signed-out">
                <section style={{
                    padding: "20px",
                    border: "1px solid #ccc",
                    borderRadius: "8px",
                    margin: "16px 0"
                }}>
                    <h3>Sign in required</h3>
                    <p>Please sign in to create new entries.</p>
                    <SignInButton mode="modal">
                        <button>Sign In</button>
                    </SignInButton>
                </section>
            </Show>
        </>
    );
}
