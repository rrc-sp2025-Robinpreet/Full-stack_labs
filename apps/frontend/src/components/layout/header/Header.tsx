import pixellRiverLogo from "./pixell-river-logo.svg";
import styles from "./Header.module.css";
import { Show, SignInButton, UserButton } from "@clerk/react";

export function Header() {
    return (
        <header className={styles.header}>
            <a href="#">Pixell River Employee Directory</a>

            <nav>
                <Show when="signed-out">
                    <SignInButton mode="modal">
                        <button>Sign In</button>
                    </SignInButton>
                </Show>

                <Show when="signed-in">
                    <UserButton />
                </Show>
            </nav>

            <img
                className={styles.logo}
                src={pixellRiverLogo}
                alt="Pixell River Financial Logo"
            />
        </header>
    );
}
