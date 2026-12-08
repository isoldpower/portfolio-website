import { RegisterAnimation } from "@shared/lib/components";
import { cn } from "@shared/lib/utilities";


function RabbitPullHover() {
    return (
        <RegisterAnimation
            id="rabbit-pull-hover"
            className={cn(
                "[&_[data-journey=rabbit-pull]]:cursor-pointer",
                "[&_[data-journey=rabbit-pull]:focus-visible]:outline-2",
                "[&_[data-journey=rabbit-pull]:focus-visible]:outline-dashed",
                "[&_[data-journey=rabbit-pull]:focus-visible]:outline-highlight"
            )}
        />
    );
}

export { RabbitPullHover };
