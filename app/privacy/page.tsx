import type { Metadata } from 'next'
import { siteCss } from '@/app/(rebrand)/_components/site-css'
import { SiteNav, SiteFooter, chromeCss } from '@/app/(rebrand)/_components/site-chrome'
import { RecordingChoice } from '@/components/visit-recording'

/**
 * Privacy, in plain words. Every line here describes what the code does
 * today (lead capture in app/api/lead, lib/submit-lead.ts; analytics in
 * app/layout.tsx). If either changes, this page changes with it. A formal,
 * lawyer-reviewed policy replaces it before paid advertising.
 */

export const metadata: Metadata = {
  title: 'Privacy: What We Collect and What We Do With It',
  description:
    'What hiring.productions collects, where it is kept, which analytics run on the site, and how to see or delete your data. Plain words, kept current.',
  alternates: { canonical: 'https://hiring.productions/privacy' },
  robots: { index: false, follow: true },
}

const UPDATED = '1 Jan 2027'

const css = `
  .pv{max-width:820px;}
  .pv h2{font-size:clamp(26px,3vw,34px);margin-top:clamp(48px,6vw,72px);}
  .pv p,.pv li{font-size:18px;line-height:1.65;color:var(--ink-2);}
  .pv p{margin-top:14px;}
  .pv ul{margin-top:14px;padding-left:20px;display:grid;gap:8px;}
  .pv b{color:var(--ink);}
  .pv a{color:var(--indigo-text);text-decoration:underline;text-underline-offset:3px;}
  .pv li#recording{scroll-margin-top:32px;}
  .pv .rec-choice{display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px;margin:14px 0 10px;}
  .pv-end{padding-bottom:clamp(96px,11vw,150px);}
`

export default function PrivacyPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: siteCss + chromeCss + css }} />
      <SiteNav />
      <header className="ph">
        <div className="wrap">
          <p className="crumbs">
            <a href="/">Home</a> / Privacy
          </p>
          <h1 className="display">What we collect, and what we do with it</h1>
          <p className="dek">The short version, in plain words, while a formal policy is reviewed by a lawyer. It goes up before we run paid advertising.</p>
          <p className="dateline">Last updated {UPDATED}</p>
        </div>
      </header>

      <section className="wrap sec-tight pv pv-end">
        <h2>When you ask us to email you something</h2>
        <p>
          We keep your email address, the page you signed up on, and what you asked for, so the email fits. That can include the job title on a
          scorecard, the numbers you put in the cost per hire calculator, your situation in &ldquo;What should I use?&rdquo;, and your company size if
          you chose to give it.
        </p>
        <ul>
          <li>
            <b>Where it&rsquo;s kept:</b> our database (Upstash), our email service (Resend), and a private Google Sheet we use as a backup.
          </li>
          <li>
            <b>What we never do:</b> sell your email, or share it with any company we review.
          </li>
          <li>
            <b>Leaving:</b> every newsletter has a one-click unsubscribe.
          </li>
          <li>
            <b>Who we are:</b> hiring.productions is made by Stephanie Murray, who also built RepVera. Some emails include a note about
            RepVera, labeled as hers.
          </li>
        </ul>

        <h2>Forms you send us</h2>
        <p>
          A stack recommendation request or a vendor submission is emailed to us and kept in the same database, so we can reply. If you send in a
          tool, we may also email or call you about it and about The Front Row.
        </p>
        <p>
          When you apply to The Front Row or submit a tool to it, we keep everything you put in the form in the same database, and
          we get an email that it came in. We use it to review your application or your tool and to contact you. If you agree to demo a company&rsquo;s tool, that company sees your name, photo, title and background with your answers about it. We won&rsquo;t share the rest of your application without your permission.
          If you leave comments on the tool, the company sees those too, with your name and a picture of the screen you were on. The comment tool we use keeps them, along with your name and email, until we delete&nbsp;them. What a company sends about its tool can be shown to the talent leaders who demo it.
        </p>
        <p>
          If you applied to The Front Row, you can open your own page with a link we email you, unless the answer was a no. It shows your own details and nobody else&rsquo;s.
          When you agree to The Front Row&rsquo;s terms there, we keep which version you agreed to and when. If you book a call with us, the booking site we use gets what you type there.
        </p>

        <p>
          When you tell us something on a page didn&rsquo;t make sense, we keep what you wrote, which page it was, and the date. We don&rsquo;t ask who
          you are.
        </p>

        <h2>The free tools</h2>
        <p>
          The interview scorecard, interview practice and cost per hire calculator run in your browser. We never keep what you type in them
          unless you ask us to email it. Interview practice saves your answers in your own browser, on your own device, so they&rsquo;re there
          when you come back. Tap &ldquo;Clear my answers&rdquo; and they&rsquo;re gone. You can&rsquo;t buy anything on this site, so we never ask for payment details.
        </p>

        <h2>Analytics and cookies</h2>
        <ul>
          <li>
            <b>Vercel Analytics:</b> counts page views, without cookies.
          </li>
          <li>
            <b>Vercel Speed Insights:</b> measures how fast pages load, anonymously.
          </li>
          <li id="recording">
            <b>Microsoft Clarity:</b> only if you say yes, it records how you move through our pages (clicks, scrolling, where you stop), so we can fix
            what&rsquo;s confusing. It hides what you type into forms, it uses cookies, and Microsoft gets the recordings too. Here&rsquo;s{' '}
            <a href="https://www.microsoft.com/privacy/privacystatement" rel="noopener">what Microsoft does with data</a>. If you say no, or
            don&rsquo;t answer, it never starts.
            <RecordingChoice />
          </li>
          <li>
            <b>A visitor count:</b> a cookie with a random number, so we don&rsquo;t count the same browser twice.
          </li>
          <li>
            <b>Our own cookies:</b> once you give us your email, a cookie remembers that you signed up. If you sign in to your Front Row page, another
            one keeps you signed in for 30 days or until you sign out.
          </li>
        </ul>
        <p>No Google Analytics, no Meta pixel, no LinkedIn tag, no selling data to advertisers.</p>

        <h2>Your data, your call</h2>
        <p>
          Email <a href="mailto:hello@hiring.productions?subject=My%20data">hello@hiring.productions</a> to see what we have on you, export it,
          correct it or delete it. We&rsquo;ll do it within seven days. If what we collect ever grows, this page changes first, with a new date
          at the top.
        </p>
      </section>
      <SiteFooter />
    </>
  )
}
