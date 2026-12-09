import { SITE_SECTIONS } from "@entities/site-artwork/model";
import { PortfolioSection } from "@processes/projects/portfolio-section";
import { ProjectBrowserSection } from "@processes/projects/project-browser-section";
import { AboutSection } from "@processes/site-artwork/about-section";
import { ContactsSection } from "@processes/site-artwork/contacts-section";
import { ExperienceSection } from "@processes/site-artwork/experience-section";
import { HeroSection } from "@processes/site-artwork/hero-section";
import { SectionTracking } from "@processes/analytics/section-tracking";
import { ScrollScene } from "@processes/site-artwork/scroll-scene";
import { ShowWhen } from "@shared/lib/components";

import type { HomePageData } from "@pages/home/types.ts";
import type { ClientLayoutPage } from "@shared/lib/types";


const HomePage: ClientLayoutPage<HomePageData> = ({
    about,
    experience,
    journey,
    projects,
    contacts,
}) => {
    return (
        <>
            <HeroSection />
            <ShowWhen when={about}>
                {(about) => <AboutSection profile={about} />}
            </ShowWhen>
            <ShowWhen when={experience}>
                {(experience) => <ExperienceSection section={experience} />}
            </ShowWhen>
            <ShowWhen when={journey.stops.length > 0}>
                <PortfolioSection journey={journey} />
            </ShowWhen>
            <ShowWhen when={projects.length > 0}>
                <ProjectBrowserSection projects={projects} />
            </ShowWhen>
            <ShowWhen when={contacts.length > 0}>
                <ContactsSection contacts={contacts} />
            </ShowWhen>
            <ScrollScene sectionIds={SITE_SECTIONS} />
            <SectionTracking sectionIds={SITE_SECTIONS} />
        </>
    );
}

export { HomePage };
