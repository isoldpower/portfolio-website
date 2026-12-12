import { useLoadAttempts } from "@features/integrations/frame-loading";

import { TerminalSession } from "./session/terminal-session.tsx";

import type { TerminalProject } from "@entities/projects/model";
import type { LoadTimeout } from "@features/integrations/frame-loading";
import type { FC } from "react";


interface TerminalProjectShellProps {
    project: TerminalProject;
    onTimeout?: (timeout: LoadTimeout) => void;
}

const TerminalProjectShell: FC<TerminalProjectShellProps> = ({
    project,
    onTimeout
}) => {
    const { attempt, retry } = useLoadAttempts();

    return (
        <TerminalSession
            key={attempt}
            project={project}
            attempt={attempt}
            onRetry={retry}
            onTimeout={onTimeout}
        />
    );
}

export { TerminalProjectShell };
