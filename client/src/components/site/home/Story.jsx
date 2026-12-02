import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Clock, Dumbbell, ShieldCheck, UserRound } from 'lucide-react';
import { SectionHeading } from '../ui';
import BgVideo from '../BgVideo';

const CTA_VIDEO = '/videos/a different kind of PT experience.MP4';

// Copy from the client's Who We Help design reference; bento positions per card.
const AUDIENCES = [
  { title: 'Everyday movement', text: 'Move through work, family life, and the moments in between with greater ease.', image: '/images/Everyday movement.png', cls: 'sm:col-span-2 lg:col-span-1 lg:row-span-2 aspect-[4/5] sm:aspect-[16/10] lg:aspect-auto' },
  { title: 'Active adults', text: 'Build a foundation for the activities and adventures that keep you moving.', image: '/images/Active adults.jpg', cls: 'aspect-[4/3] lg:aspect-auto' },
  { title: 'Runners & athletes', text: 'Return to training with a plan shaped around the demands of your sport.', image: '/images/EverydayMovement.jpg', cls: 'aspect-[4/3] lg:aspect-auto' },
  { title: 'Strength & performance', text: 'Develop movement capacity, control, and confidence for what comes next.', image: '/images/Strength & performance.jpg', cls: 'sm:col-span-2 aspect-[4/3] sm:aspect-[2/1] lg:aspect-auto' },
];

const STEPS = [
  { title: 'FIND THE ROOT CAUSE OF YOUR PAIN', text: 'A comprehensive biomechanical assessment identifies the cause of your problem and what must be done to get you back to the activities you enjoy.' },
  { title: 'RESTORE STRENGTH AND MOBILITY', text: 'A treatment plan tailored specifically to you and your goals, so you get stronger, reduce pain, and reach your goals more efficiently.' },
  { title: 'REVENT FUTURE INJURIES', text: 'Once current symptoms are treated, the focus shifts to optimizing your physical health and well-being through preventive strategies.' },
];

const OFFER = [
  { icon: Clock, title: 'A FULL OF 60 MINUTES', text: 'Time to understand your condition, ask questions and set goals.' },
  { icon: UserRound, title: 'ONE-ON-ONE, ALWAYS', text: 'No sharing time with other patients and no rushed sessions.' },
  { icon: Dumbbell, title: 'PT MEETS STRENGTH & CONDITIONING', text: 'Get better faster with less chance of reinjury.' },
  { icon: ShieldCheck, title: 'PREVENTION BUILT IN', text: 'Recover now and prevent future issues.' },
];

// Informational only: the arrow is decorative, cards are not links.
function AudienceCard({ a, i }) {
  return (
    <div className={`reveal relative min-h-[260px] overflow-hidden bg-navy ${a.cls}`} style={{ transitionDelay: `${i * 90}ms` }} data-testid={`who-card-${a.title.toLowerCase().replace(/[^a-z]+/g, '-')}`}>
      <Image src={a.image} alt="" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent" aria-hidden />
      <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-navy/50 to-transparent" aria-hidden />
      <span className="absolute left-4 top-4 text-xs font-semibold text-white [text-shadow:0_1px_3px_rgba(0,29,57,0.7)]">{String(i + 1).padStart(2, '0')}</span>
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
        <div>
          <h3 className="font-heading text-2xl font-semibold text-white sm:text-3xl">{a.title}</h3>
          <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-200 sm:text-sm">{a.text}</p>
        </div>
    
      </div>
    </div>
  );
}

export function WhoWeTreat() {
  return (
    <section className="bg-slate-50 py-20 lg:py-28" data-testid="home-who">
      <div className="container-site">
        <div className="grid items-end gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="eyebrow flex items-center gap-3 text-teal">Who we help</p>
            {/* <h2 className="mt-5 font-heading text-4xl font-bold leading-[1.05] text-navy sm:text-5xl lg:text-4xl" data-testid="home-who-title">YOUR GOALS. <br/>YOUR MOVEMENT. <em className="block font-heading italic text-teal">YOUR STARTING POINT.</em></h2> */}
            <h2 className="display mt-3 text-2xl text-navy sm:text-3xl lg:text-4xl" data-testid="home-who-title">
  YOUR GOALS.<br />
  YOUR MOVEMENT. <br /><em className="text-teal">YOUR STARTING POINT.</em>
</h2>
          </div>
          <p className="max-w-sm text-slate-600 lg:justify-self-end">There&rsquo;s no single definition of progress. We meet you where you are and build from there.</p>
        </div>
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_0.8fr_0.8fr] lg:grid-rows-[280px_280px]">
          {AUDIENCES.map((a, i) => <AudienceCard key={a.title} a={a} i={i} />)}
        </div>
      </div>
    </section>
  );
}

export function ApproachSection() {
  return (
    <section className="bg-slate-50 py-20 lg:py-28" data-testid="home-approach">
      <div className="container-site">
        <SectionHeading eyebrow="Our approach" title="Your path from pain to performance" />
        <ol className="relative mt-14 grid gap-10 lg:grid-cols-3 lg:gap-8">
          <div className="absolute bottom-4 left-7 top-4 w-px bg-teal/30 lg:bottom-auto lg:left-7 lg:right-7 lg:top-7 lg:h-px lg:w-auto" aria-hidden />
          {STEPS.map((s, i) => (
            <li key={s.title} className="reveal relative flex gap-6 lg:block" style={{ transitionDelay: `${i * 120}ms` }} data-testid={`process-step-${i + 1}`}>
              <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-navy font-heading text-lg font-bold text-white ring-8 ring-slate-50">{i + 1}</span>
              <div className="lg:mt-6">
                <p className="eyebrow text-teal">Step {i + 1}</p>
                <h3 className="mt-2 font-heading text-xl font-semibold text-navy">{s.title}</h3>
                <p className="mt-3 max-w-sm leading-relaxed text-slate-600">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function WhatWeOffer() {
  return (
    <section className="bg-white py-20 lg:py-28" data-testid="home-offer">
      <div className="container-site grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="reveal relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-100 lg:aspect-[5/6]">
          {/* <Image src="/images/stock/neck.webp" alt="A physical therapist treating a patient's neck and shoulder" fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" /> */}
          <BgVideo src={CTA_VIDEO} lazy className="absolute inset-0 h-full w-full object-cover object-[50%_30%]" /> 
        </div>
        <div className="reveal">
          <SectionHeading eyebrow="What we offer" title="A different kind of physical therapy experience" intro="If you’ve felt let down by traditional outpatient PT clinics, we offer 1-on-1 care that blends physical therapy with strength and conditioning principles." />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {OFFER.map((o) => (
              <li key={o.title} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal"><o.icon className="h-5 w-5" aria-hidden /></span>
                <div><h3 className="font-heading font-semibold text-navy">{o.title}</h3><p className="mt-1 text-[15px] leading-relaxed text-slate-600">{o.text}</p></div>
              </li>
            ))}
          </ul>
          <Link href="/about-us/" className="btn-site-outline mt-10" data-testid="offer-about-link">Why Prevent &amp; Restore <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  );
}
