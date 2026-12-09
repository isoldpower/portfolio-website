import { RegisterAnimation } from "@shared/lib/components";
import { cn } from "@shared/lib/utilities";


function AttentionPing() {
    return (
        <RegisterAnimation
            id="attention-ping"
            className={cn(
                "before:pointer-events-none before:absolute before:inset-0 before:border before:border-highlight",
                "before:opacity-0 before:animate-attention-ping motion-reduce:before:hidden"
            )}
        />
    );
}

export { AttentionPing };
