import { Text } from "@shared/ui-toolkit/typography";

import type { FC, ReactNode } from "react";


interface FallbackScreenOutputProps {
    children: ReactNode;
}

const FallbackScreenOutput: FC<FallbackScreenOutputProps> = ({ children }) => {
    return (
        <Text as="p" tone="negative" className="m-0 break-all">
            {children}
        </Text>
    );
};

FallbackScreenOutput.displayName = "FallbackScreenOutput";

export { FallbackScreenOutput };
export type { FallbackScreenOutputProps };
