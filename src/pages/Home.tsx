import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import ChapterFigure from '../components/ChapterFigure';
import { blogPosts as seedPosts, type BlogPost } from '../data/blogData';
import { CHAPTERS, postsInChapter, parseDate } from '../data/chapters';
import { FIT_CALL_URL, OPERATING_SPINE_URL, METMOV_URL } from '../constants';

/**
 * The Field Manual (2026-10-01). The home page is a table of contents, not a
 * feed. Seven chapters (six method classes + operating in public), each with the one line a founder recognises, the figure
 * of the mechanism, and the essay count. The essays themselves come from the
 * same seed + /api/posts refresh the writing page uses, so every Wednesday
 * post files itself into a chapter without anyone touching this page.
 */
export default function Home() {
  const [posts, setPosts] = useState<BlogPost[]>(seedPosts);

  useEffect(() => {
    fetch('/api/posts?limit=200')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        const list: BlogPost[] | undefined = Array.isArray(d) ? d : d?.posts;
        if (list && list.length) setPosts(list);
      })
      .catch(() => {});
  }, []);

  const total = posts.length;
  const latest = [...posts].sort((a, b) => parseDate(b.date) - parseDate(a.date)).slice(0, 3);

  return (
    <>
      <SEO
        title="Anjani Pandey | A field manual for founder-led businesses"
        description="Every growing company breaks in one of six ways. A field manual on how founder-led businesses break and what to install instead, written weekly by Anjani Pandey, founder of MetMov LLP."
        canonical="https://www.anjanipandey.com/"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Person",
          "@id": "https://www.anjanipandey.com/#person",
          "name": "Anjani Pandey",
          "url": "https://www.anjanipandey.com",
          "image": "https://www.anjanipandey.com/og-image.png",
          "jobTitle": "Founder & Managing Partner",
          "description": "Writes the field manual on how founder-led businesses break. Builds operating systems, including his own multi-subsystem Claude-kernel OS, run in public. Founder, MetMov LLP.",
          "worksFor": { "@type": "Organization", "@id": "https://metmov.com/#organization", "name": "MetMov LLP", "url": "https://www.metmov.com" },
          "alumniOf": { "@type": "EducationalOrganization", "name": "Indian School of Business" },
          "address": { "@type": "PostalAddress", "addressLocality": "Bengaluru", "addressCountry": "IN" },
          "sameAs": ["https://www.linkedin.com/in/anjanispandey/", "https://github.com/anjanisp-tech", "https://www.metmov.com"],
          "knowsAbout": ["AI operating systems", "Operations", "Business Scaling", "Systems Thinking", "B2B Consulting"]
        }}
      />

      {/* Opening */}
      <section className="pt-28 md:pt-36 pb-10 md:pb-14">
        <div className="container-custom">
          <div className="grid lg:grid-cols-[1.25fr_1fr] gap-10 lg:gap-16 items-start">
            <div className="grid gap-6">
              <span className="label-mono">A field manual for founder-led businesses · {total} essays · one added every week</span>
              <h1 className="mb-0">Every growing company breaks in one of six ways.</h1>
              <p className="text-lg md:text-xl text-accent-light max-w-[44ch]">
                Fifteen years inside operating teams, now written down as a manual. Find the chapter that sounds like your week. Each one ends with what to do about it.
              </p>
              <div className="margin-note">
                <span className="label-mono">About the author</span>
                <span>Anjani Pandey. Founder, MetMov LLP. ISB. Bengaluru. Runs his own firm on nine AI systems, in public.</span>
              </div>
            </div>

            <aside className="border border-border bg-white p-6 grid gap-5 self-start">
              <span className="label-mono">Start here if you are</span>
              <div className="grid gap-4">
                <div>
                  <p className="font-bold text-accent mb-0.5">A founder who is the bottleneck</p>
                  <p className="text-sm">Chapter 01, then book an Operating Spine scoping call.</p>
                </div>
                <div>
                  <p className="font-bold text-accent mb-0.5">An operator who wants your own system</p>
                  <p className="text-sm">Chapter 07, then the AI Setup Sprint.</p>
                </div>
              </div>
              <Link to="/ai-training#workshop-form" data-cta="workshop-form" className="btn-primary justify-self-start gap-2">
                Ask about a team workshop <ArrowRight size={16} />
              </Link>
              <Link to="/ai-check" data-cta="ai-check" className="text-sm font-bold text-primary inline-flex items-center gap-1">
                Or take the 4-minute AI check <ArrowRight size={14} />
              </Link>
              <a href={OPERATING_SPINE_URL} target="_blank" rel="noopener noreferrer" data-cta="operating-spine" className="text-sm font-bold text-primary inline-flex items-center gap-1">
                Or book a 30-minute call <ArrowRight size={14} />
              </a>
            </aside>
          </div>
        </div>
      </section>

      {/* Contents */}
      <section className="pt-6 pb-16 md:pt-8 md:pb-24">
        <div className="container-custom grid gap-4">
          <span className="label-mono">Contents</span>
          <div className="rule-top grid md:grid-cols-2">
            {CHAPTERS.map((ch, i) => {
              const count = postsInChapter(ch, posts).length;
              const left = i % 2 === 0;
              return (
                <Link
                  key={ch.slug}
                  to={`/manual/${ch.slug}`}
                  className={`group grid grid-cols-[auto_1fr] gap-x-5 gap-y-1 py-6 border-b border-border ${left ? 'md:border-r md:pr-6' : 'md:pl-6'} ${ch.slug === 'operating-in-public' ? 'md:col-span-2 md:border-r-0 md:pl-0 bg-muted mt-4 px-5 border border-border' : ''}`}
                >
                  <span className="label-mono pt-1.5">{ch.number}</span>
                  <div className="grid gap-1">
                    <h3 className="text-xl md:text-2xl mb-0 tracking-[-0.025em] group-hover:text-primary transition-colors">{ch.title}</h3>
                    {ch.method && <span className="label-mono-muted">{ch.method}</span>}
                    <p className="text-accent-light mb-0">{ch.ask}</p>
                    <span className="label-mono-muted mt-1">{count} {count === 1 ? 'essay' : 'essays'}</span>
                  </div>
                  <div className="col-span-2 md:col-start-2 mt-3 text-accent">
                    <ChapterFigure slug={ch.slug} size="thumb" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Latest + offers */}
      <section className="py-16 md:py-20 border-t border-border bg-white">
        <div className="container-custom grid lg:grid-cols-[1.4fr_1fr] gap-12">
          <div className="grid gap-3 content-start">
            <span className="label-mono">Added most recently</span>
            <div className="rule-top">
              {latest.map((p) => (
                <Link key={p.id} to={`/blog/${p.id}`} className="group grid sm:grid-cols-[120px_1fr] gap-1 sm:gap-5 py-4 border-b border-border">
                  <span className="label-mono-muted pt-1">{p.date}</span>
                  <span className="text-lg font-bold tracking-[-0.02em] text-accent group-hover:text-primary transition-colors">{p.title}</span>
                </Link>
              ))}
            </div>
            <Link to="/writing" className="text-sm font-bold text-primary inline-flex items-center gap-1 mt-2">
              All {total} essays, by date <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid gap-3 content-start">
            <span className="label-mono">Four ways to work with me</span>
            <div className="rule-top">
              {[
                // Order follows brand rules v1.6 (2026-11-04): workshop, Readiness Review, MetMov next step, one-person sprints lower down. 8A S17 fix 2, 2026-11-05.
                { t: 'AI workshops for teams', s: 'For companies. A hands-on session where your people build their first AI helper.', href: '/services#ai-workshops' },
                { t: 'AI Readiness Review', s: 'For a firm that wants a plan before it buys another AI tool. Over two to three weeks I pick the first jobs worth handing to AI, then build one of them.', href: '/services#ai-readiness-review' },
                { t: 'Safe AI Setup, then the Check, through MetMov', s: 'For a firm that wants more after a workshop. MetMov sets up AI with safety controls across the whole firm, then finds what is breaking in how it runs.', href: METMOV_URL },
                { t: 'For one person', s: 'Your own working AI system, built with you in a few sessions.', href: '/services#ai-setup-sprint' },
              ].map((o) => {
                const inner = (
                  <>
                    <span className="text-lg font-bold tracking-[-0.02em] text-accent group-hover:text-primary transition-colors">{o.t}</span>
                    <span className="text-sm text-accent-light">{o.s}</span>
                  </>
                );
                const cls = 'group grid gap-1 py-4 border-b border-border';
                return o.href.startsWith('http')
                  ? <a key={o.t} href={o.href} target="_blank" rel="noopener noreferrer" data-cta="metmov-safe-ai-setup" className={cls}>{inner}</a>
                  : <Link key={o.t} to={o.href} className={cls}>{inner}</Link>;
              })}
            </div>
            {/* /os is a static page in public/os, not a React route, so a plain link. */}
            <a href="/os" className="text-sm font-bold text-primary inline-flex items-center gap-1 mt-2">
              See the system I run my own firm on <ArrowRight size={14} />
            </a>
            <Link to="/case-studies" className="text-sm font-bold text-primary inline-flex items-center gap-1">
              See the work: case studies from my own builds <ArrowRight size={14} />
            </Link>
            <a href={FIT_CALL_URL} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-primary inline-flex items-center gap-1 mt-2">
              Not sure which? Book a 30-minute call <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
