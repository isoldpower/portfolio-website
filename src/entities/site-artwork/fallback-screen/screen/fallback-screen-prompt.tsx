import { PlainText, Text } from "@shared/ui-toolkit/typography";

import type { FC, ReactNode } from "react";


interface FallbackScreenPromptProps {
    children: ReactNode;
}

const FallbackScreenPrompt: FC<FallbackScreenPromptProps> = ({ children }) => {
    return (
        <Text as="p" tone="accent" className="m-0 [text-shadow:var(--text-shadow-soft)]">
            <PlainText aria-hidden="true">{"$ "}</PlainText>
            <PlainText>{children}</PlainText>
        </Text>
    );
};

FallbackScreenPrompt.displayName = "FallbackScreenPrompt";

export { FallbackScreenPrompt };
export type { FallbackScreenPromptProps };
