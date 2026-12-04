import Image from "next/image";
import Link from "next/link";

import { CtaButtons } from "@/components/CtaButtons";
import {
  SchemaOrg,
  breadcrumbSchema,
  faqSchema,
} from "@/components/SchemaOrg";
import { TrackedLink } from "@/components/TrackedLink";
import { FINISH_IMAGES, GALLERY_IMAGES, PROCESS_IMAGES } from "@/lib/images";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

const pagePath = "/areas-covered/greystones";

export const metadata = pageMeta({
  title: "Kitchen Wrapping Greystones Sheffield | S11 Kitchen Wraps",
  description:
    "Kitchen wrapping in Greystones, Sheffield for S11 homes near Greystones Road, Bingham Park, High Storrs Road, Shepherd Wheel and Whiteley Woods.",
  path: pagePath,
});

const greystonesFitChecks = [
  {
    title: "A quieter S11 finish",
    body: "Greystones kitchens often suit calm matt colours, warm woods and stone-effect counters rather than a hard showroom look. We bring samples so you can judge them in your own light.",
  },
  {
    title: "Family use before fashion",
    body: "Homes around Greystones Road, Dobbin Hill and High Storrs Road are often practical family houses. We check the everyday wear zones before recommending a wrap.",
  },
  {
    title: "Access without the rip-out",
    body: "A wrap avoids skips and big deliveries, but parking, steps, narrow drives and school-time traffic still matter around Greystones and the High Storrs edge.",
  },
] as const;

const routeNotes = [
  "Greystones Road, Dobbin Hill and Bingham Park Road",
  "High Storrs Road, High Storrs Rise and nearby school-run routes",
  "Bingham Park, Whiteley Woods and the Porter Valley edge",
  "The Greystones pub, St Gabriel's Church and Shepherd Wheel nearby",
  "Hunter's Bar, Banner Cross, Ecclesall and Endcliffe edges",
  "S11 streets towards Ranmoor, Bents Green and Hangingwater",
] as const;

const quoteQuestions = [
  "Are the doors flat and stable, or is old vinyl lifting around edges, handles or heat zones?",
  "Would a worktop wrap solve the tired look, or are joins, sink cut-outs and hob areas too damaged?",
  "Does the finish need to suit a long-term family kitchen, a sale-ready refresh or a rental update?",
  "Are there access notes around Greystones Road, Dobbin Hill, High Storrs Road, Bingham Park Road or nearby side streets?",
] as const;

const finishOptions = [
  {
    label: "Soft matt doors",
    detail:
      "Warm white, mushroom, taupe, sage and muted blue finishes can modernise a Greystones kitchen without making an older S11 home feel cold.",
  },
  {
    label: "Wood-effect details",
    detail:
      "A natural woodgrain can work well where the room looks towards gardens, Bingham Park or the Porter Valley, especially with simple handles and calm wall colours.",
  },
  {
    label: "Stone-effect worktops",
    detail:
      "If the cupboards are sound but the laminate counter is dating the room, a stone-effect wrap can change the surface you notice first.",
  },
] as const;

const faqs = [
  {
    question: "Do you cover Greystones in Sheffield?",
    answer:
      "Yes. We cover Greystones, Greystones Road, Dobbin Hill, Bingham Park Road, High Storrs Road, Hunter's Bar, Banner Cross, Endcliffe, Ecclesall and nearby S11 streets. Send your postcode with kitchen photos and we will confirm coverage before arranging a survey.",
  },
  {
    question: "Is kitchen wrapping suitable for older Greystones homes?",
    answer:
      "Often, but the surface matters more than the age of the house. We check for peeling foil, swollen MDF, loose laminate, damaged edges, old paint and water marks before recommending wrapping.",
  },
  {
    question: "Can you wrap worktops in a Greystones kitchen?",
    answer:
      "Usually, if the worktop is secure, dry and sound around joins, sink cut-outs, hob areas and upstands. We can quote for worktops only, doors only or a full kitchen wrap.",
  },
  {
    question: "How much does a Greystones kitchen wrap cost?",
    answer:
      "Most full Sheffield kitchen wraps start from around 1,250 pounds. A Greystones quote depends on door count, worktop length, preparation, finish choice and access.",
  },
] as const;

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Kitchen wrapping in Greystones, Sheffield",
  serviceType: "Kitchen vinyl wrapping",
  description:
    "Kitchen door, cupboard, panel and worktop vinyl wrapping for Greystones, S11 and nearby south-west Sheffield homes.",
  provider: {
    "@type": "HomeAndConstructionBusiness",
    name: SITE.name,
    url: SITE.url,
    telephone: SITE.phoneTel,
    email: SITE.email,
  },
  areaServed: [
    {
      "@type": "Place",
      name: "Greystones",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Sheffield",
        addressRegion: "South Yorkshire",
        postalCode: "S11",
        addressCountry: "GB",
      },
    },
    { "@type": "Place", name: "Greystones Road" },
    { "@type": "Place", name: "High Storrs Road" },
    { "@type": "Place", name: "Bingham Park" },
    { "@type": "Place", name: "Hunter's Bar" },
    { "@type": "Place", name: "Banner Cross" },
    { "@type": "Place", name: "Ecclesall" },
  ],
  url: `${SITE.url}${pagePath}`,
};

const pageImages = [
  {
    src: GALLERY_IMAGES[3].src,
    alt: "Stone-effect kitchen wrap finish suited to a Greystones Sheffield home",
    caption: "A calm worktop and door finish can modernise a sound S11 kitchen.",
  },
  {
    src: PROCESS_IMAGES[0].src,
    alt: "Kitchen surface checks before wrapping in a Sheffield home",
    caption: "Before quoting, we check the surfaces that decide whether a wrap will last.",
  },
  {
    src: FINISH_IMAGES[0].src,
    alt: "Kitchen wrap colour samples for Greystones homes in Sheffield",
    caption: "Samples help the finish work with the room, not just the brochure.",
  },
] as const;

export default function GreystonesKitchenWrappingPage() {
  return (
    <>
      <SchemaOrg
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Areas Covered", path: "/areas-covered" },
            { name: "Greystones", path: pagePath },
          ]),
          serviceJsonLd,
          faqSchema(faqs),
        ]}
      />

      <section className="section-padding bg-mist/40">
        <div className="container-site grid gap-10 lg:grid-cols-[1.03fr_0.97fr] lg:items-center">
          <div>
            <p className="eyebrow">Greystones kitchen wrapping</p>
            <h1 className="mt-4 max-w-4xl font-heading text-5xl font-medium sm:text-6xl">
              Kitchen Wrapping in Greystones, Sheffield
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/65">
              Greystones kitchens often sit in S11 homes where the cupboards are
              still useful, but the colour, doors or worktops make the whole
              room feel tired. Wrapping can refresh the visible surfaces without
              a full rip-out.
            </p>
            <p className="mt-5 max-w-2xl leading-relaxed text-ink/65">
              We cover Greystones Road, Dobbin Hill, Bingham Park Road, High
              Storrs Road and nearby streets towards Hunter&apos;s Bar, Banner
              Cross, Endcliffe and Ecclesall. You get straight advice on whether
              your kitchen is suitable before we talk finishes.
            </p>
            <CtaButtons
              className="mt-8"
              quoteLabel="Get a Greystones Quote"
              showCall
              callLabel={`Call ${SITE.phoneDisplay}`}
            />
          </div>

          <figure className="overflow-hidden rounded-[2rem] bg-linen shadow-sm">
            <div className="relative aspect-[4/5]">
              <Image
                src={pageImages[0].src}
                alt={pageImages[0].alt}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            </div>
            <figcaption className="px-5 py-4 text-sm text-ink/60">
              {pageImages[0].caption}
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:items-start">
            <div>
              <p className="eyebrow">Why local detail matters</p>
              <h2 className="mt-4 font-heading text-4xl font-medium sm:text-5xl">
                Greystones deserves more than a broad Ecclesall answer
              </h2>
            </div>
            <div className="space-y-5 leading-relaxed text-ink/65">
              <p>
                Search results for kitchen wrapping in Greystones mostly point
                to broad Sheffield or Ecclesall pages. That can help with cost,
                but it misses the details that shape a real S11 job: hillier
                access, busy school routes, family kitchens and homes beside the
                Porter Valley.
              </p>
              <p>
                Bingham Park is part of the Grade II registered Porter Valley
                Parks, with Whiteley Woods and Shepherd Wheel close by. Homes
                around Greystones Road and the park edge often suit finishes
                that feel settled and homely rather than glossy and stark.
              </p>
              <p>
                If you are comparing options first, start with our{" "}
                <Link href="/services" className="font-medium text-moss link-underline">
                  kitchen wrapping services
                </Link>
                , check the{" "}
                <Link href="/pricing" className="font-medium text-moss link-underline">
                  Sheffield kitchen wrap pricing guide
                </Link>
                , or browse{" "}
                <Link href="/areas-covered" className="font-medium text-moss link-underline">
                  other areas we cover
                </Link>
                .
              </p>
            </div>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {greystonesFitChecks.map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-ink/8 bg-linen/70 p-7"
              >
                <h3 className="font-heading text-2xl font-medium">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-ink/65">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-mist/40">
        <div className="container-site grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <figure className="overflow-hidden rounded-[2rem] bg-linen shadow-sm">
            <div className="relative aspect-[4/3]">
              <Image
                src={pageImages[1].src}
                alt={pageImages[1].alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
            <figcaption className="px-5 py-4 text-sm text-ink/60">
              {pageImages[1].caption}
            </figcaption>
          </figure>

          <div>
            <p className="eyebrow">Survey-first quote</p>
            <h2 className="mt-4 font-heading text-4xl font-medium sm:text-5xl">
              We check the kitchen before we price the wrap
            </h2>
            <p className="mt-5 leading-relaxed text-ink/65">
              Wrapping is good value only when the base kitchen is worth
              keeping. A Greystones survey looks at the doors, edges, panels,
              worktops and access so you know whether wrapping is the sensible
              route.
            </p>
            <ul className="mt-8 grid gap-3">
              {quoteQuestions.map((question) => (
                <li
                  key={question}
                  className="rounded-2xl bg-linen px-5 py-4 text-sm leading-relaxed text-ink/70 shadow-sm"
                >
                  {question}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-site grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="eyebrow">Greystones coverage</p>
            <h2 className="mt-4 font-heading text-4xl font-medium">
              From Greystones Road to the Porter Valley edge
            </h2>
            <div className="mt-5 space-y-5 leading-relaxed text-ink/65">
              <p>
                Greystones sits between several areas we already cover, but it
                has its own feel: quieter S11 streets, park-edge homes, school
                routes around High Storrs and quick links down towards
                Hunter&apos;s Bar and Endcliffe.
              </p>
              <p>
                If you are on a boundary street, nearby pages may help too:{" "}
                <Link href="/areas-covered/ecclesall" className="font-medium text-moss link-underline">
                  Ecclesall kitchen wrapping
                </Link>
                ,{" "}
                <Link href="/areas-covered/nether-edge" className="font-medium text-moss link-underline">
                  Nether Edge kitchen wrapping
                </Link>{" "}
                and{" "}
                <Link href="/areas-covered/broomhill" className="font-medium text-moss link-underline">
                  Broomhill kitchen wrapping
                </Link>
                .
              </p>
              <TrackedLink
                href={`tel:${SITE.phoneTel}`}
                event="phone_click"
                params={{ location: "greystones_local_section" }}
                className="inline-flex font-medium text-moss link-underline"
              >
                Call {SITE.phoneDisplay} for Greystones kitchen wrapping advice
              </TrackedLink>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {routeNotes.map((note) => (
              <div
                key={note}
                className="rounded-2xl border border-ink/8 bg-mist/50 px-5 py-4 text-sm font-medium text-ink/75"
              >
                {note}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-mist/40">
        <div className="container-site grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="eyebrow">Finish direction</p>
            <h2 className="mt-4 font-heading text-4xl font-medium sm:text-5xl">
              Choose a finish that works with the house
            </h2>
            <p className="mt-5 leading-relaxed text-ink/65">
              A good wrap should look as though it belongs in the kitchen, not
              as though it has been copied from a showroom board. We look at the
              light, flooring, handles, tiles and how hard the room is used
              before narrowing down the finish.
            </p>
            <div className="mt-8 grid gap-4">
              {finishOptions.map((item) => (
                <article
                  key={item.label}
                  className="rounded-2xl border border-ink/8 bg-linen/70 px-5 py-4"
                >
                  <h3 className="font-heading text-2xl font-medium">
                    {item.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>
            <p className="mt-6 text-sm leading-relaxed text-ink/65">
              If the counter is the main problem, the{" "}
              <Link
                href="/pricing/worktop-wrap-cost-sheffield"
                className="font-medium text-moss link-underline"
              >
                worktop wrap cost guide
              </Link>{" "}
              explains what affects worktop-only pricing in Sheffield.
            </p>
          </div>

          <figure className="overflow-hidden rounded-[2rem] bg-linen shadow-sm">
            <div className="relative aspect-[4/3]">
              <Image
                src={pageImages[2].src}
                alt={pageImages[2].alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
            <figcaption className="px-5 py-4 text-sm text-ink/60">
              {pageImages[2].caption}
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-site max-w-3xl">
          <p className="eyebrow">Greystones FAQs</p>
          <h2 className="mt-4 font-heading text-4xl font-medium">
            Questions before wrapping a Greystones kitchen
          </h2>
          <div className="mt-10 space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="rounded-2xl bg-linen open:bg-linen/80"
              >
                <summary className="cursor-pointer list-none px-6 py-5 font-heading text-xl font-medium">
                  {faq.question}
                </summary>
                <p className="border-t border-ink/8 px-6 py-5 text-sm leading-relaxed text-ink/65">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-moss text-linen">
        <div className="container-site section-padding">
          <div className="grid gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:items-center">
            <div>
              <p className="eyebrow text-linen/60">Free Greystones quote</p>
              <h2 className="mt-4 max-w-3xl font-heading text-4xl font-medium text-linen sm:text-5xl">
                Want a straight answer on your Greystones kitchen?
              </h2>
              <p className="mt-5 max-w-2xl leading-relaxed text-linen/70">
                Send wide photos of the kitchen, close-ups of worn door edges or
                worktops, and your postcode. We will explain whether a door
                wrap, worktop wrap or full kitchen wrap is worth pricing.
              </p>
              <div className="mt-8">
                <CtaButtons
                  onDark
                  showCall
                  quoteLabel="Ask for a Free Survey"
                  callLabel={`Call ${SITE.phoneDisplay}`}
                />
              </div>
            </div>

            <div className="rounded-3xl border border-linen/15 bg-linen/8 p-6">
              <p className="font-heading text-2xl font-medium text-linen">
                What to include
              </p>
              <p className="mt-4 text-sm leading-relaxed text-linen/70">
                Use the{" "}
                <Link href="/contact" className="font-medium text-linen link-underline">
                  contact form
                </Link>{" "}
                and include wide photos, close-ups of problem edges, notes about
                parking or access, and whether you are near Greystones Road,
                Bingham Park, High Storrs Road, Dobbin Hill or Hunter&apos;s Bar.
              </p>
              <p className="mt-5 text-sm text-linen/70">
                Call {SITE.phoneDisplay} if you would rather talk it through
                first.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
