import { NextSeo } from 'next-seo';

const SITE_NAME = 'KNR AutoFilter';
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://knrautofilter.com';
const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'contact@knrautofilter.com';

function LegalPage({ title, children }) {
  return (
    <div className="container" style={{ paddingTop: 48, paddingBottom: 80, maxWidth: 860 }}>
      <h1 className="section-title" style={{ marginBottom: 8 }}>{title}</h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: 40 }}>Last updated: {new Date().toLocaleDateString('en-IN', { dateStyle: 'long' })}</p>
      <div style={{ color: 'var(--text-secondary)', lineHeight: 1.85, fontSize: '0.975rem' }}>
        {children}
      </div>
    </div>
  );
}

function H2({ children }) {
  return <h2 style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.5rem', letterSpacing: '0.05em', margin: '32px 0 12px' }}>{children}</h2>;
}

function P({ children }) {
  return <p style={{ marginBottom: 16 }}>{children}</p>;
}

export function DMCA() {
  return (
    <>
      <NextSeo title="DMCA Policy" />
      <LegalPage title="DMCA Policy">
        <P>{SITE_NAME} respects intellectual property rights and complies with the Digital Millennium Copyright Act (DMCA). We respond to notices of alleged copyright infringement as per the procedures below.</P>
        <H2>Reporting Copyright Infringement</H2>
        <P>If you believe your copyrighted work is being infringed on our site, please send a written notice to <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: 'var(--accent)' }}>{CONTACT_EMAIL}</a> with the following information:</P>
        <ul style={{ paddingLeft: 24, marginBottom: 16 }}>
          {['Your full legal name and contact information','A description of the copyrighted work claimed to be infringed','The specific URL(s) of the allegedly infringing material','A statement that you have a good faith belief the use is not authorized','A statement under penalty of perjury that the information is accurate','Your electronic or physical signature'].map(i => (
            <li key={i} style={{ marginBottom: 8 }}>{i}</li>
          ))}
        </ul>
        <H2>Response & Takedown</H2>
        <P>Upon receiving a valid DMCA notice, we will remove the infringing content within 48–72 hours and notify the uploader. Repeat infringers will have their accounts terminated.</P>
        <H2>Counter-Notice</H2>
        <P>If you believe your content was removed in error, you may submit a counter-notice with your contact information, identification of the removed material, and a statement under penalty of perjury that the material was removed by mistake.</P>
      </LegalPage>
    </>
  );
}

export function PrivacyPolicy() {
  return (
    <>
      <NextSeo title="Privacy Policy" />
      <LegalPage title="Privacy Policy">
        <P>This Privacy Policy explains how {SITE_NAME} ("we", "us", or "our") collects, uses, and protects your personal information.</P>
        <H2>Information We Collect</H2>
        <P>We collect information you provide directly (name, email, username), automatically (IP address, browser type, pages visited, watch history), and from third parties (Telegram, OAuth providers).</P>
        <H2>How We Use Your Information</H2>
        <ul style={{ paddingLeft: 24, marginBottom: 16 }}>
          {['To provide and improve our streaming services','To personalize your content recommendations','To process transactions and manage subscriptions','To send service updates and notifications (you can opt out)','To analyze usage patterns and improve performance','To comply with legal obligations'].map(i => <li key={i} style={{ marginBottom: 8 }}>{i}</li>)}
        </ul>
        <H2>Cookies</H2>
        <P>We use cookies for authentication, preferences, and analytics. You can disable cookies in your browser settings, but some features may not function properly.</P>
        <H2>Data Sharing</H2>
        <P>We do not sell your personal data. We may share data with trusted service providers (hosting, analytics, payment processing) under strict confidentiality agreements.</P>
        <H2>Data Security</H2>
        <P>We implement industry-standard security measures including encryption, secure connections (HTTPS), and regular security audits.</P>
        <H2>Your Rights</H2>
        <P>You have the right to access, update, or delete your personal data at any time. Contact us at <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: 'var(--accent)' }}>{CONTACT_EMAIL}</a> for data-related requests.</P>
        <H2>Contact</H2>
        <P>For privacy concerns, email us at <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: 'var(--accent)' }}>{CONTACT_EMAIL}</a>.</P>
      </LegalPage>
    </>
  );
}

export function Terms() {
  return (
    <>
      <NextSeo title="Terms of Service" />
      <LegalPage title="Terms of Service">
        <P>By accessing {SITE_NAME}, you agree to these Terms of Service. Please read them carefully before using our platform.</P>
        <H2>1. Acceptance</H2>
        <P>By using {SITE_NAME}, you confirm that you are at least 13 years old and agree to be bound by these terms and our Privacy Policy.</P>
        <H2>2. Use of Service</H2>
        <P>You may use {SITE_NAME} for personal, non-commercial purposes only. You agree not to: reproduce or distribute content commercially, use automated tools to scrape content, attempt to bypass security measures, upload malicious content, or harass other users.</P>
        <H2>3. Content</H2>
        <P>We do not host any files on our servers. All streaming links are user-submitted or sourced from third-party hosts. We do not guarantee availability or quality of content.</P>
        <H2>4. Premium Membership</H2>
        <P>Premium subscriptions are billed as described at the time of purchase. Refunds are issued within 3 days of purchase if no content was accessed. Subscriptions auto-renew unless cancelled.</P>
        <H2>5. Disclaimer</H2>
        <P>{SITE_NAME} is provided "as is" without warranties of any kind. We are not responsible for any damages arising from use of the platform.</P>
        <H2>6. Changes</H2>
        <P>We reserve the right to modify these terms at any time. Continued use of the service constitutes acceptance of the updated terms.</P>
        <H2>7. Contact</H2>
        <P>Questions about these terms? Email <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: 'var(--accent)' }}>{CONTACT_EMAIL}</a>.</P>
      </LegalPage>
    </>
  );
}

export default Terms;
