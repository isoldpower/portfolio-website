import { Component } from "react";

import type { ErrorInfo, ReactNode } from "react";


interface RenderBoundaryProps {
    fallback: ReactNode;
    onError?: (error: unknown) => void;
    children: ReactNode;
}

interface RenderBoundaryState {
    hasFailed: boolean;
}

class RenderBoundary extends Component<RenderBoundaryProps, RenderBoundaryState> {
    override state: RenderBoundaryState = { hasFailed: false };

    static getDerivedStateFromError(): RenderBoundaryState {
        return { hasFailed: true };
    }

    override componentDidCatch(error: unknown, _errorInfo: ErrorInfo): void {
        this.props.onError?.(error);
    }

    override render(): ReactNode {
        return this.state.hasFailed ? this.props.fallback : this.props.children;
    }
}

export { RenderBoundary };
export type { RenderBoundaryProps };
