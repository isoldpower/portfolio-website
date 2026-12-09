import { RegisterAnimation } from "@shared/lib/components";

function AttentionGlow() {
    return (
        <RegisterAnimation
            id="attention-glow"
            className="animate-attention-glow motion-reduce:animate-none"
        />
    );
}

export { AttentionGlow };
