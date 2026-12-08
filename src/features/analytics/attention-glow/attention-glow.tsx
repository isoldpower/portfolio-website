import { RegisterAnimation } from "@shared/lib/components";

import type { AnimationDescriptor } from "@shared/lib/components";


const ATTENTION_GLOW: AnimationDescriptor = {
    id: "attention-glow",
    className: "animate-attention-glow motion-reduce:animate-none",
};

function AttentionGlow() {
    return <RegisterAnimation {...ATTENTION_GLOW} />;
}

export { AttentionGlow };
