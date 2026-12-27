import Image from "next/image";
import type { ReactNode } from "react";
import s from "../sample.module.css";
import type { Labels, SiteConfig } from "../sites/types";
import { Check, Message, Phone, Pin, Plus, Stars } from "./Icons";
import { MapGraphic } from "./MapGraphic";
import { PortfolioGrid } from "./Portfolio";
import { QuestionForm } from "./QuestionForm";
import { Reveal } from "./Reveal";
import { BookButton, SheetButton } from "./SampleSheet";
import { ServiceMenu } from "./Services";

type Props = { site: SiteConfig; L: Labels };

function Heading({ id, children, tag }: { id: string; children: ReactNode; tag?: string }) {
  return (
    <div className={s.heading}>
      <h2 id={id} className={s.h2}>
        {children}
      </h2>
      {tag && <span className={s.tag}>{tag}</span>}
    </div>
  );
}

export function Hero({ site, L }: Props) {
  const { photo } = site.hero;
  return (
    <section className={s.hero} id="top" aria-labelledby="hero-title">
      <div className={s.heroMedia}>
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes="(min-width: 900px) 62vw, 100vw"
          preload
          fetchPriority="high"
          style={{ objectPosition: photo.focus }}
        />
      </div>
      <div className={s.heroInner}>
        <div className={s.heroText}>
          <p className={s.kicker}>
            <Pin />
            {site.neighborhood}, {site.city}
          </p>
          <h1 id="hero-title" className={s.h1}>
            {site.hero.headline}
          </h1>
          <p className={s.lead}>{site.hero.subhead}</p>
          <div className={s.heroActions}>
            <BookButton heroCta>{L.book}</BookButton>
            <a className={`${s.btn} ${s.btnGhost}`} href="#services">
              {L.seePrices}
            </a>
          </div>
          <p className={s.rating}>
            <span className={s.stars}>
              <Stars />
            </span>
            {L.ratingLine}
          </p>
        </div>
      </div>
    </section>
  );
}

export function Facts({ site }: Props) {
  return (
    <ul className={s.facts}>
      {site.facts.map((f) => (
        <li key={f}>
          <Check />
          {f}
        </li>
      ))}
    </ul>
  );
}

export function Services({ site, L }: Props) {
  return (
    <section className={s.section} id="services" aria-labelledby="services-title">
      <div className={`${s.container} ${s.split}`}>
        <Heading id="services-title" tag={L.samplePrices}>
          {L.services}
        </Heading>
        <Reveal>
          <ServiceMenu categories={site.services} bookLabel={L.book} />
        </Reveal>
      </div>
    </section>
  );
}

export function Portfolio({ site, L }: Props) {
  return (
    <section className={`${s.section} ${s.sectionTint}`} id="work" aria-labelledby="work-title">
      <div className={s.container}>
        <Heading id="work-title" tag={L.samplePhotos}>
          {L.portfolio}
        </Heading>
        <Reveal>
          <PortfolioGrid
            photos={site.portfolio}
            labels={{ open: L.openPhoto, previous: L.previousPhoto, next: L.nextPhoto, close: L.close }}
          />
        </Reveal>
      </div>
    </section>
  );
}

export function About({ site, L }: Props) {
  const { photo, text } = site.about;
  return (
    <section className={s.section} id="about" aria-labelledby="about-title">
      <div className={`${s.container} ${s.about}`}>
        <Reveal className={s.aboutPhoto}>
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="(min-width: 900px) 40vw, 100vw"
            style={{ objectPosition: photo.focus }}
          />
        </Reveal>
        <Reveal>
          <Heading id="about-title">{L.about}</Heading>
          <p className={s.aboutText}>{text}</p>
          <p className={s.small}>{site.licenseLine}</p>
        </Reveal>
      </div>
    </section>
  );
}

export function SocialGrid({ site, L }: Props) {
  return (
    <section className={`${s.section} ${s.sectionTight}`} aria-labelledby="social-title">
      <div className={s.container}>
        <div className={s.socialHead}>
          <div className={s.heading}>
            <h2 id="social-title" className={s.h3}>
              {site.handle}
            </h2>
            <span className={s.tag}>{L.sampleHandle}</span>
          </div>
          <SheetButton className={s.btnSmall}>{L.follow}</SheetButton>
        </div>
        <Reveal>
          <ul className={s.socialGrid}>
            {site.social.map((p) => (
              <li key={p.src}>
                <Image src={p.src} alt={p.alt} width={p.width} height={p.height} sizes="(min-width: 900px) 16vw, 33vw" />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function Reviews({ site, L }: Props) {
  return (
    <section className={`${s.section} ${s.sectionTint}`} aria-labelledby="reviews-title">
      <div className={s.container}>
        <Heading id="reviews-title" tag={L.sampleReviews}>
          {L.reviews}
        </Heading>
        <Reveal>
          <ul className={s.cards}>
            {site.reviews.map((r) => (
              <li key={r.name} className={s.card}>
                <figure className={s.review}>
                  <span className={s.stars}>
                    <Stars />
                  </span>
                  <blockquote>“{r.quote}”</blockquote>
                  <figcaption>
                    {r.name}, {r.place}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function Policies({ site, L }: Props) {
  return (
    <section className={s.section} aria-labelledby="policies-title">
      <div className={s.container}>
        <Heading id="policies-title">{L.policies}</Heading>
        <Reveal>
          <ul className={s.cards}>
            {site.policies.map((p) => (
              <li key={p.title} className={s.card}>
                <h3 className={s.h3}>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function Faq({ site, L }: Props) {
  return (
    <section className={`${s.section} ${s.sectionLine}`} aria-labelledby="faq-title">
      <div className={`${s.container} ${s.split}`}>
        <Heading id="faq-title">{L.faq}</Heading>
        <Reveal className={s.faq}>
          {site.faq.map((f) => (
            <details key={f.question}>
              <summary>
                {f.question}
                <Plus />
              </summary>
              <p>{f.answer}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function Visit({ site, L }: Props) {
  return (
    <section className={`${s.section} ${s.sectionTint}`} id="visit" aria-labelledby="visit-title">
      <div className={s.container}>
        <Heading id="visit-title">{L.visit}</Heading>
        <div className={s.visit}>
          <Reveal className={s.visitInfo}>
            <div className={s.mapCard}>
              <MapGraphic />
            </div>
            <dl className={s.visitList}>
              <div>
                <dt>{L.location}</dt>
                <dd>{site.location.text}</dd>
              </div>
              <div>
                <dt>{L.parking}</dt>
                <dd>{site.location.parkingNote}</dd>
              </div>
            </dl>
            <table className={s.hours}>
              <caption>{L.hours}</caption>
              <tbody>
                {site.hours.map((h) => (
                  <tr key={h.days}>
                    <th scope="row">{h.days}</th>
                    <td>{h.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className={s.visitActions}>
              <a className={`${s.btn} ${s.btnPrimary}`} href={`sms:${site.phone.sms}`}>
                <Message />
                {L.text}
              </a>
              <a className={`${s.btn} ${s.btnGhost}`} href={`tel:${site.phone.tel}`}>
                <Phone />
                {L.call}
              </a>
            </div>
          </Reveal>
          <Reveal>
            <QuestionForm topics={site.form.topics} labels={L} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Closing({ site, L }: Props) {
  return (
    <section className={s.closing} aria-labelledby="closing-title">
      <div className={s.container}>
        <h2 id="closing-title" className={s.h2}>
          {L.closing}
        </h2>
        <BookButton>{L.book}</BookButton>
      </div>
    </section>
  );
}

export function Footer({ site, L }: Props) {
  return (
    <footer className={s.footer}>
      <div className={`${s.container} ${s.footerGrid}`}>
        <div>
          <p className={s.footerName}>{site.name}</p>
          <p>
            {site.neighborhood}, {site.city}, {site.state}
          </p>
          <p>
            <a href={`tel:${site.phone.tel}`}>{site.phone.display}</a>
          </p>
          <p>{site.handle}</p>
        </div>
        <div>
          {site.hours.map((h) => (
            <p key={h.days}>
              {h.days}: {h.time}
            </p>
          ))}
        </div>
        <div>
          <p>{site.licenseLine}</p>
          <p>{L.copyright}</p>
          <p>{L.footerNote}</p>
        </div>
      </div>
    </footer>
  );
}
