import { RegisterAnimation } from "@shared/lib/components";
import { cn } from "@shared/lib/utilities";

import type { AnimationDescriptor } from "@shared/lib/components";


const ATTENTION_PING: AnimationDescriptor = {
    id: "attention-ping",
    className: cn(
        "before:pointer-events-none before:absolute before:inset-0 before:border before:border-highlight",
        "before:opacity-0 before:animate-attention-ping motion-reduce:before:hidden"
    ),
};

function AttentionPing() {
    return <RegisterAnimation {...ATTENTION_PING} />;
}

export { AttentionPing };
