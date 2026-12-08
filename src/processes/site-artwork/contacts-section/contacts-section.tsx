import { useTranslation } from "react-i18next";

import { ContactsBody } from "@entities/site-artwork/contacts-body";
import { ScrollRise } from "@features/site-artwork/scroll-reveal";
import { AnimationComposer } from "@shared/lib/components";
import { CarrotIslandScene } from "@widgets/site-artwork/carrot-island-scene";
import { ContactsList } from "@widgets/site-artwork/contacts-list";
import { SectionHeading } from "@widgets/site-artwork/section-heading";

import type { ContactEntry } from "@entities/site-artwork/model";


interface ContactsSectionProps {
    contacts: readonly ContactEntry[];
}

function ContactsSection({ contacts }: ContactsSectionProps) {
    const { t } = useTranslation();

    return (
        <ContactsBody id="contacts" className="my-20 md:my-24">
            <ContactsBody.Header>
                <SectionHeading text={t("contacts.label")} />
            </ContactsBody.Header>
            <ContactsList contacts={contacts} />
            <AnimationComposer>
                <ScrollRise />
                <ContactsBody.Aside>
                    <CarrotIslandScene />
                </ContactsBody.Aside>
            </AnimationComposer>
        </ContactsBody>
    );
}

export { ContactsSection };
export type { ContactsSectionProps };
