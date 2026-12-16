import React, { useLayoutEffect } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Braces, Camera, Gamepad2, Globe2,
  House, Layers3, Mail, MonitorSmartphone, Plane, HeartPulse, Workflow, Check, PenLine, ShieldCheck,
} from 'lucide-react';
import { email, projects, tools } from './site.js';
import { demos, ExampleCards, Examples, StudioBlog, DemoSite } from './AgencyPages.jsx';
import CoastCompass from './CoastCompass.jsx';
import OakAnchor from './OakAnchor.jsx';
import Stillwell from './Stillwell.jsx';

const navigation = [
  ['Home', '/'],
  ['Services & Pricing', '/#services'],
  ['Examples', '/examples'],
  ['Other Services', '/services'],
  ['Our Projects', '/projects'],
  ['Blog', '/blog'],
  ['Creator Tools', '/tools'],
  ['Contact', '/contact'],
];

const services = [
  [Globe2, 'Websites & landing pages', 'Make a strong first impression, explain your offer clearly, and give visitors a clear next step on any screen.'],
  [MonitorSmartphone, 'Custom apps & portals', 'Give customers a place to get things done and your team a better way to manage the work behind it.'],
  [Layers3, 'Progressive web apps', 'Give repeat visitors an app-like experience they can open in a browser and install on supported devices.'],
  [Workflow, 'Lead capture & integrations', 'Connect inquiry forms to the tools your team already uses so new leads reach the right people.'],
  [Gamepad2, 'Games, quizzes & learning', 'Help people learn, practice, and remember through interactive experiences they can play in a browser.'],
  [Braces, 'Creator tools & utilities', 'Turn repetitive tasks into focused browser tools that make everyday work easier.'],
];

function Brand() {
  return <a className="brand" href="/">
    <img src="/favicon.png" width="39" height="39" alt="" />
    <span>Callista Digital</span>
  </a>;
}

function Header({ page }) {
  return <header className="header">
    <div className="shell header-inner">
      <Brand />
      <nav aria-label="Main navigation">
        {navigation.map(([label, url]) => (
          <a key={label} href={url} aria-current={url === (page === 'home' ? '/' : '/' + page) ? 'page' : undefined}>{label}</a>
        ))}
      </nav>
    </div>
  </header>;
}

function Footer() {
  return <footer className="footer">
    <div className="shell footer-inner">
      <Brand />
      <p>Independent web & software studio</p>
      <a href={'mailto:' + email}>{email}</a>
    </div>
  </footer>;
}

function ToolsGrid() {
  return <div className="tools-grid">
    {tools.map(({ name, description, url, icon: Icon }) => (
      <article className="tool-card" key={name}>
        <div className="tool-top">
          <span className="tool-icon"><Icon aria-hidden="true" size={23} /></span>
          <span className={'status' + (url ? ' available' : '')}>{url ? 'Available Now' : 'Coming Soon'}</span>
        </div>
        <h2 className="tool-title">{name}</h2>
        <p>{description}</p>
        {url && <a className="text-link" href={url}>Launch Tool <ArrowUpRight aria-hidden="true" size={18} /></a>}
      </article>
    ))}
  </div>;
}

function ProjectCard({ project }) {
  const { name, category, description, url, action, artwork, image } = project;
  return <article className="project-card">
    <div className={'project-art ' + artwork} aria-hidden="true">
      {image && <img src={image} alt="" />}
      {artwork === 'close' && <House size={80} strokeWidth={1} />}
      {artwork === 'travel' && <Plane size={80} strokeWidth={1} />}
      {artwork === 'pressure' && <HeartPulse size={80} strokeWidth={1} />}
    </div>
    <div className="project-copy">
      <p className="eyebrow">{category}</p>
      <h3>{name}</h3>
      <p>{description}</p>
      <a className="text-link" href={url}>{action} <ArrowUpRight aria-hidden="true" size={18} /></a>
    </div>
  </article>;
}

const packageFeatures = [
  'Custom design built around your brand',
  'Responsive website for desktop, tablet and mobile',
  'Clear service pages and customer inquiry calls to action',
  'Blog and article publishing workspace',
  'Basic search-friendly page structure and metadata',
  'Hosting and ongoing maintenance through Callista Digital',
];

function WebsiteOffer() {
  return <section className="band" id="services" aria-labelledby="services-title">
    <div className="shell section">
      <p className="eyebrow">01 / Your digital home</p>
      <h2 id="services-title">A website that works<br />as hard as you do.</h2>
      <p className="intro">A professionally designed home for your business, with a straightforward price and a partner to keep it running.</p>
      <div className="agency-offer">
        <div className="offer-details">
          <p className="eyebrow">The custom website &amp; blog package</p>
          <h3>Built for your business.<br />Designed around your brand.</h3>
          <div className="offer-features">{packageFeatures.map(feature => <div key={feature}><Check size={20} aria-hidden="true" /><span>{feature}</span></div>)}</div>
        </div>
        <div className="offer-price">
          <span className="eyebrow">Standard package</span>
          <div className="price-number">$997</div>
          <p className="price-caption">One-time design &amp; setup</p>
          <div className="price-divider" />
          <div className="maintenance-price">$50<span> / month</span></div>
          <p className="price-caption">Hosting &amp; ongoing maintenance</p>
          <a className="button primary" href="/contact">Request a consultation <ArrowRight size={19} aria-hidden="true" /></a>
          <p className="fine-print">Scope is agreed before work begins. Domain purchases, extensive integrations, e-commerce and custom software are quoted separately.</p>
        </div>
      </div>
      <div className="editor-highlight">
        <div className="editor-icon"><PenLine size={30} aria-hidden="true" /></div>
        <div><h3>Your voice. Your content.</h3><p>Publish your own articles through a dedicated editor portal. Share your expertise, update your audience and grow your online presence without having to write code or hire a designer for every new post.</p></div>
      </div>
    </div>
  </section>;
}

function Home() {
  return <>
    <section className="hero">
      <div className="hero-art" aria-hidden="true" />
      <div className="shell hero-copy">
        <p className="eyebrow"><span className="signal" /> Custom websites · Real business solutions</p>
        <h1>Your business deserves <em>a better website.</em></h1>
        <p className="lede">We design custom websites and blogs that help businesses look professional, earn trust and turn visitors into conversations. We build it, you make it yours.</p>
        <div className="actions">
          <a className="button primary" href="/contact">Request a consultation <ArrowRight aria-hidden="true" size={19} /></a>
          <a className="button secondary" href="#services">See pricing <ArrowDown aria-hidden="true" size={18} /></a>
        </div>
      </div>
    </section>

    <WebsiteOffer />

    <section className="shell section" id="work" aria-labelledby="work-title">
      <p className="eyebrow">02 / Website &amp; blog examples</p>
      <h2 id="work-title">See what we can build for you.</h2>
      <p className="intro">Explore three demo websites with different design styles and fully browsable sample articles. Your website is designed around your own brand.</p>
      <ExampleCards />
      <a className="text-link" href="/examples">Explore all website examples <ArrowRight size={18}/></a>
    </section>

    <section className="band" aria-labelledby="process-title">
      <div className="shell section">
        <p className="eyebrow">03 / The process</p>
        <h2 id="process-title">From idea to launch.</h2>
        <div className="process-grid">{[['01','Consultation','Tell us about your business, customers and goals. We agree on the project scope and price.'],['02','Design & build','We create your custom website, prepare the editor and present the design for your review.'],['03','Launch & support','Once approved, we launch the site and show you how to publish articles. Ongoing hosting and maintenance keep your site supported.']].map(([number,title,description]) => <article className="service-card" key={number}><span className="step-number">{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
      </div>
    </section>

    <section className="shell section split" aria-labelledby="more-title"><div><p className="eyebrow">04 / Beyond websites</p><h2 id="more-title">Need something more?</h2><p className="intro">We also design custom software, customer portals and interactive experiences.</p><a className="text-link" href="/services">Explore other services <ArrowRight size={18}/></a></div><div className="tool-teaser"><PenLine size={32}/><h3>From our blog</h3><p>Ideas to help your business build a stronger online presence.</p><a className="text-link" href="/blog">Read the journal <ArrowRight size={18}/></a></div></section>
    <section className="shell section split" id="about" aria-labelledby="about-title">
      <div>
        <p className="eyebrow">05 / About</p>
        <h2 id="about-title">About Callista Digital</h2>
      </div>
      <div className="about-copy">
        <p>Callista Digital is an independent web and software studio. We build for businesses that need a better way to reach customers, deliver a service, or run a process.</p>
        <p>We start with who will use the product and what they need to do. Those answers guide the design, the technology, and what goes into the first release.</p>
      </div>
    </section>

    <section className="band" id="contact" aria-labelledby="contact-title">
      <div className="shell section contact">
        <p className="eyebrow">06 / Contact</p>
        <h2 id="contact-title">Let’s build your next website.</h2>
        <p className="intro">Tell us about your business and the website you have in mind. We’ll discuss your goals, scope and the right next step.</p>
        <a className="button primary" href={'mailto:' + email + '?subject=Callista%20Digital%20website%20consultation&body=Business%20name%3A%0ACurrent%20website%20(if%20any)%3A%0AProject%20goals%3A%0APreferred%20time%20to%20talk%3A'}>
          <Mail aria-hidden="true" size={19} /> Request a consultation
        </a>
        <p className="contact-note">Opens your email app · {email}</p>
      </div>
    </section>
  </>;
}

function CreatorTools() {
  return <section className="tools-page" aria-labelledby="tools-title">
    <div className="shell section">
      <p className="eyebrow"><span className="signal" /> Callista Digital / Utilities</p>
      <h1 id="tools-title">Creator Tools</h1>
      <p className="lede">Browser-based utilities for creators and small teams. Explore what’s available and what we’re building next.</p>
      <ToolsGrid />
    </div>
  </section>;
}

function OtherServices(){return <section className="shell section agency-page"><p className="eyebrow">Custom digital solutions</p><h1>Beyond the website.</h1><p className="intro">Need software tailored to your business? These services are individually scoped and quoted.</p><div className="service-grid">{services.map(([Icon,title,description])=><article className="service-card" key={title}><Icon size={24}/><h3>{title}</h3><p>{description}</p></article>)}</div><a className="button primary page-cta" href="/contact">Discuss your project <ArrowRight size={18}/></a></section>}
function Projects(){return <section className="shell section agency-page"><p className="eyebrow">Built by Callista Digital</p><h1>Our projects.</h1><p className="intro">Explore the software and technology brands we create in-house. These are our own products, not client case studies.</p><div className="project-grid">{[...projects].sort((a,b)=>Number(b.name==='Travel Pro X')-Number(a.name==='Travel Pro X')).map(project=><ProjectCard key={project.name} project={project}/>)}</div></section>}
function ContactPage(){return <section className="shell section agency-page contact"><p className="eyebrow">Let’s get to work</p><h1>Tell us about your business.</h1><p className="intro">Whether you need a custom website and blog or a more advanced software solution, start with a consultation.</p><a className="button primary" href={'mailto:'+email+'?subject=Callista%20Digital%20consultation&body=Business%20name%3A%0AProject%20goals%3A%0APreferred%20time%20to%20talk%3A'}><Mail size={19}/> Request a consultation</a><p className="contact-note">Opens your email app · {email}</p></section>}
export default function App({page='home'}) {
  useLayoutEffect(() => { document.getElementById(window.location.hash.slice(1))?.scrollIntoView(); }, []);
  const demo=demos.find(d=>'demo-'+d.id===page);
  if(page==='demo-travel')return <CoastCompass/>;
  if(page==='demo-home')return <OakAnchor/>;
  if(page==='demo-wellness')return <Stillwell/>;
  if(demo)return <DemoSite demo={demo}/>;
  const Page=({home:Home,tools:CreatorTools,examples:Examples,services:OtherServices,projects:Projects,blog:StudioBlog,contact:ContactPage})[page]||Home;
  return <><a className="skip" href="#main">Skip to content</a><Header page={page}/><main id="main" tabIndex={-1}><Page/></main><Footer/></>;
}
