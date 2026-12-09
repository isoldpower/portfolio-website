import { Text } from "@shared/ui-toolkit/typography";

import type { FC, ReactNode } from "react";


interface VisitorChoiceMessageProps {
    children: ReactNode;
}

const VisitorChoiceMessage: FC<VisitorChoiceMessageProps> = ({ children }) => {
    return (
        <Text as="p" family="mono" size="xs" tone="strong" className="m-0">
            {children}
        </Text>
    );
};

VisitorChoiceMessage.displayName = "VisitorChoiceMessage";

export { VisitorChoiceMessage };
export type { VisitorChoiceMessageProps };
