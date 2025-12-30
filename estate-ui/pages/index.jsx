import Head from 'next/head';
import Hero from '../components/Hero';
import Problem from '../components/Problem';
import Solution from '../components/Solution';
import HowItWorks from '../components/HowItWorks';
import Pricing from '../components/Pricing';
import FAQ from '../components/FAQ';
import CTA from '../components/CTA';
import BookingEmbed from '../components/BookingEmbed';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Head>
        <title>Estate Administration Services - We Handle All The Paperwork After A Death</title>
        <meta name="description" content="Full-service estate administration. We notify 70+ institutions, close accounts, and file all paperwork after a death. Done in 30 days. $2,500 flat fee." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />

        <meta property="og:title" content="Estate Administration Services" />
        <meta property="og:description" content="We handle all the paperwork after a death so families can focus on grieving." />
        <meta property="og:type" content="website" />

        <meta name="keywords" content="estate administration, post-death services, account closure, death paperwork, estate services" />
      </Head>

      <main className="min-h-screen">
        <Hero />
        <Problem />
        <Solution />
        <HowItWorks />
        <Pricing />
        <FAQ />
        <BookingEmbed />
        <CTA />
        <Footer />
      </main>
    </>
  );
}