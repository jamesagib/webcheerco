import { notFound } from "next/navigation";
import { BottomBar } from "../components/BottomBar";
import { Header } from "../components/Header";
import { SampleSheetProvider } from "../components/SampleSheet";
import {
  About,
  Closing,
  Facts,
  Faq,
  Footer,
  Hero,
  Policies,
  Portfolio,
  Reviews,
  Services,
  SocialGrid,
  Visit,
} from "../components/Sections";
import { getSite } from "../sites";
import { labelsFor, sectionOn } from "../sites/labels";

export default async function SamplePage({ params }: { params: Promise<{ slug: string }> }) {
  const site = getSite((await params).slug);
  if (!site) notFound();

  const L = labelsFor(site);
  const on = (key: Parameters<typeof sectionOn>[1]) => sectionOn(site, key);
  const props = { site, L };

  const links = [
    on("services") && { href: "#services", label: L.navServices },
    on("portfolio") && { href: "#work", label: L.navPortfolio },
    on("about") && { href: "#about", label: L.navAbout },
    on("visit") && { href: "#visit", label: L.navVisit },
  ].filter((l) => l !== false);

  return (
    <SampleSheetProvider booking={site.booking} title={L.samplePill} closeLabel={L.close}>
      <Header
        wordmark={site.shortName}
        pill={L.samplePill}
        links={links}
        bookLabel={L.book}
        menuLabel={L.menu}
        closeLabel={L.close}
      />
      <main>
        <Hero {...props} />
        {on("facts") && <Facts {...props} />}
        {on("services") && <Services {...props} />}
        {on("portfolio") && <Portfolio {...props} />}
        {on("about") && <About {...props} />}
        {on("socialGrid") && <SocialGrid {...props} />}
        {on("reviews") && <Reviews {...props} />}
        {on("policies") && <Policies {...props} />}
        {on("faq") && <Faq {...props} />}
        {on("visit") && <Visit {...props} />}
        {on("closing") && <Closing {...props} />}
      </main>
      <Footer {...props} />
      <BottomBar bookLabel={L.book} textLabel={L.textShort} sms={site.phone.sms} />
    </SampleSheetProvider>
  );
}
