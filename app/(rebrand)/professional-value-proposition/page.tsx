import type { Metadata } from 'next'
import Image from 'next/image'
import { siteCss } from '@/app/(rebrand)/_components/site-css'
import { SiteNav, SiteFooter, chromeCss } from '@/app/(rebrand)/_components/site-chrome'
import { shortListCss } from '@/app/(rebrand)/_components/short-list'
import { ToolHero, StepHead, toolPageCss } from '@/app/(rebrand)/_components/tool-hero'
import { JsonLd, graph, SITE } from '@/app/(rebrand)/_components/structured'
import { RepveraPeek, repveraPeekCss } from '@/app/(rebrand)/_components/repvera-peek'
import { ValuePropBuilder } from '@/app/(rebrand)/_components/value-prop-builder'
import { valuePropCss } from '@/app/(rebrand)/_components/value-prop-css'
import { captureCss } from '@/app/(rebrand)/_components/widgets-css'
import { quotes } from '@/lib/repvera-quotes'

/**
 * "What's my professional value proposition?" (Stephanie, Nov 15, 2026).
 * The builder turns what you do and what people say about working with you
 * into one line, four ways. Then RepVera, in Stephanie's words: it helps you
 * uncover your value prop through how others experience working with you,
 * with Tai's quote about seeing the themes (shown once he approves it).
 * The hiring mirror is /employer-value-proposition.
 */

const PATH = '/professional-value-proposition'
const TITLE = 'What’s my professional value proposition?'

export const metadata: Metadata = {
  title: 'What’s My Professional Value Proposition? Build Yours From What People Say About You',
  description:
    'Say what you’re known for, easily. Start with what people who have worked with you say, finish “I’m known for…”, and see how it sounds when someone says “Tell me about yourself” or “What would your last manager say about you?” Free, and nothing is saved.',
  alternates: { canonical: PATH },
}


export default function Page() {
  const tai = quotes(['tai-themes'])[0]

  const url = `${SITE}${PATH}`
  const ld = graph(
    {
      '@type': 'WebApplication',
      '@id': `${url}#tool`,
      name: TITLE,
      url,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any',
      description: 'Finish “I’m known for…” from the words people who have worked with you use about you, and hear how it sounds in an interview and in conversation.',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': `${SITE}/#organization` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'For job seekers', item: `${SITE}/for-job-seekers` },
        { '@type': 'ListItem', position: 3, name: TITLE, item: url },
      ],
    },
  )

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: siteCss + chromeCss + shortListCss + toolPageCss + repveraPeekCss + valuePropCss + captureCss + css }} />
      <JsonLd data={ld} />
      <SiteNav active="seekers" />
      <ToolHero
        side="seekers"
        crumbs={
          <>
            <a href="/">Home</a> / <a href="/for-job-seekers">For job seekers</a> / Value proposition
          </>
        }
        sticker="Free, nothing saved"
        title={TITLE}
        dek="It starts with “I’m known for…”, and the people you’ve worked with have already said the rest."
      />
      <p className="wrap vp-jump">
        Hiring? <a className="tl" href="/employer-value-proposition">Build your employer value&nbsp;proposition</a>
      </p>

      <section className="wrap sec sl-sec sl-sec-seekers" id="build">
        <StepHead title="Build yours" sub="Start with what other people say. Your line updates as you type." />
        <ValuePropBuilder
          side="seekers"
          noWords={{ text: 'Nobody has said it in writing yet?', href: '#repvera', label: 'Get receipts from the people who’ve worked with you' }}
          proof={{ text: 'Right now, this is your word. Receipts from people who’ve worked with you back it up.', href: '#repvera', label: 'See how' }}
        />
      </section>

      <section className="wrap sec sl-sec sl-sec-seekers" id="repvera">
        <StepHead title="Find it in how others experience working with you" />
        <RepveraPeek side="seekers" page="value-prop" campaign="value_prop" body="RepVera helps you uncover your value prop. It’s one link with the receipts, in their words. Send it with your application." />
        {tai && (
          <figure className="vp-quote">
            <blockquote>&ldquo;{tai.text}&rdquo;</blockquote>
            <figcaption>
              {tai.photo && (
                <span className="vp-quote-av">
                  <Image src={tai.photo} alt="" width={112} height={112} />
                </span>
              )}
              <span>
                <b>{tai.name}</b>
                <span>{tai.title}</span>
              </span>
            </figcaption>
          </figure>
        )}
        <p className="tp-fine">Nobody pays to be featured.</p>
      </section>

      <SiteFooter />
    </>
  )
}

const css = `
  .vp-jump{margin-top:28px;font-size:16px;font-weight:700;color:var(--ink-2);}
  .vp-quote{margin:44px 0 0;padding:22px 24px;background:#fff;border:3px solid var(--ink);border-radius:16px;box-shadow:6px 6px 0 var(--ink);max-width:860px;}
  .vp-quote blockquote{margin:0;font-size:clamp(18px,1.8vw,21px);line-height:1.5;font-weight:700;color:var(--ink);text-wrap:pretty;}
  .vp-quote figcaption{display:flex;align-items:center;gap:14px;margin-top:16px;font-size:14.5px;line-height:1.35;color:var(--ink-2);}
  .vp-quote figcaption > span:last-child{display:grid;}
  .vp-quote figcaption b{font-size:16px;color:var(--ink);}
  .vp-quote-av{position:relative;flex:none;width:56px;height:56px;border-radius:50%;border:2px solid var(--ink);overflow:hidden;background:var(--lavender);}
  .vp-quote-av img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}
  #repvera .tp-fine{margin-top:36px;}
`
