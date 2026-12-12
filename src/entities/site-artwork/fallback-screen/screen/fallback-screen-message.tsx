import { Text } from "@shared/ui-toolkit/typography";

import type { FC, ReactNode } from "react";


interface FallbackScreenMessageProps {
    children: ReactNode;
}

const FallbackScreenMessage: FC<FallbackScreenMessageProps> = ({ children }) => {
    return (
        <Text as="h1" family="sans" size="3xl" weight="bold" tone="strong" className="m-0 mt-6 max-w-2xl font-sans">
            {children}
        </Text>
    );
};

FallbackScreenMessage.displayName = "FallbackScreenMessage";

export { FallbackScreenMessage };
export type { FallbackScreenMessageProps };
