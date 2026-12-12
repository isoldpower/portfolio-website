import { cn } from "@shared/lib/utilities";

import type { FC, HTMLAttributes } from "react";


type ContactsBodyAsideProps = HTMLAttributes<HTMLDivElement>;

const ContactsBodyAside: FC<ContactsBodyAsideProps> = ({ className, ...props }) => {
    return (
        <div
            className={cn(
                "col-span-12 flex justify-center pt-6",
                "sm:relative sm:top-14 sm:col-span-5 sm:justify-end sm:self-end sm:pt-0 md:pr-8",
                className
            )}
            {...props}
        />
    );
};

ContactsBodyAside.displayName = "ContactsBodyAside";

export { ContactsBodyAside };
export type { ContactsBodyAsideProps };
