import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function PrivacyPolicy() {
  return (
    <div className="bg-white min-h-screen">
      <SEO
        title="Privacy Policy | Anjani Pandey"
        description="Privacy policy for anjanipandey.com. Learn how we collect, use, and protect your data."
        canonical="https://www.anjanipandey.com/privacy"
      />
      <section className="pt-48 pb-32 md:pt-60 md:pb-48">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-accent/40 hover:text-accent transition-colors mb-12">
              <ArrowLeft size={16} /> Back to Home
            </Link>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-12">Privacy Policy</h1>
            
            <div className="prose prose-lg prose-accent max-w-none text-accent-light">
              <p className="font-bold">Effective Date: 25 December 2026</p>
              <p>Website: <a href="https://www.anjanipandey.com/" className="text-accent hover:underline">https://www.anjanipandey.com/</a></p>
              
              <div className="bg-muted/30 p-6 rounded-sm border border-border mb-12">
                <p className="m-0"><strong>Owner:</strong> Anjani Sharan Pandey</p>
                <p className="m-0"><strong>Contact Email:</strong> <a href="mailto:contact@anjanipandey.com" className="text-accent hover:underline">contact@anjanipandey.com</a></p>
              </div>

              <h2 className="text-2xl font-bold text-accent mt-12 mb-6">1. Introduction</h2>
              <p>
                This Privacy Policy explains how personal data is collected, used, stored, and protected when you access or interact with <a href="https://www.anjanipandey.com/" className="text-accent hover:underline">https://www.anjanipandey.com/</a>. This website operates globally and can be accessed from multiple jurisdictions, including the European Union, the United Kingdom, the United States, and other regions.
              </p>
              <p>
                By using this website, you acknowledge the practices described in this Policy.
              </p>

              <h2 className="text-2xl font-bold text-accent mt-12 mb-6">2. Data Controller</h2>
              <p>
                For purposes of applicable data protection laws, including the General Data Protection Regulation (GDPR), the data controller is:
              </p>
              <p>
                <strong>Anjani Sharan Pandey</strong><br />
                Email: <a href="mailto:contact@anjanipandey.com" className="text-accent hover:underline">contact@anjanipandey.com</a>
              </p>

              <h2 className="text-2xl font-bold text-accent mt-12 mb-6">3. Personal Data Collected</h2>
              <h3 className="text-xl font-bold mt-8 mb-4">A. Data You Provide Voluntarily</h3>
              <p>When you:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Submit a contact form</li>
                <li>Book a call</li>
                <li>Subscribe to updates</li>
                <li>Send a direct inquiry</li>
                <li>Use the chat assistant on this site (your messages and its replies are saved)</li>
                <li>Use the AI check, the team check or the workshop form (your answers are saved)</li>
                <li>Use the cost calculator (the numbers you enter are saved, with your email only if you give it)</li>
                <li>Post a comment (your name and comment are shown publicly)</li>
              </ul>
              <p>You can provide:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Name</li>
                <li>Email address</li>
                <li>Phone number</li>
                <li>Company name</li>
                <li>Role or designation</li>
                <li>Any information voluntarily shared in your message</li>
              </ul>

              <h3 className="text-xl font-bold mt-8 mb-4">B. Automatically Collected Data</h3>
              <p>When visiting the website, certain technical information can be collected:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>IP address</li>
                <li>Browser type and version</li>
                <li>Device information</li>
                <li>Time zone</li>
                <li>Pages visited</li>
                <li>Referring URL</li>
                <li>Usage patterns</li>
              </ul>
              <p>This can be collected through cookies, analytics tools, or hosting providers.</p>

              <h2 className="text-2xl font-bold text-accent mt-12 mb-6">4. Legal Basis for Processing (GDPR)</h2>
              <p>
                If you are located in the European Economic Area (EEA) or United Kingdom, personal data is processed under one or more of the following lawful bases:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Consent</strong>: when you voluntarily submit information, or press Accept on the cookie banner</li>
                <li><strong>Legitimate Interest</strong>: to operate, improve, and secure the website</li>
                <li><strong>Contractual Necessity</strong>: if you enter into a consulting engagement</li>
                <li><strong>Legal Obligation</strong>: if required under applicable law</li>
              </ul>

              <h2 className="text-2xl font-bold text-accent mt-12 mb-6">4A. If You Are in India</h2>
              <p>
                If you are located in India, personal data is processed under India's Digital Personal Data Protection Act, 2023 and its rules. You can use the rights in section 8 by writing to <a href="mailto:contact@anjanipandey.com" className="text-accent hover:underline">contact@anjanipandey.com</a>.
              </p>

              <h2 className="text-2xl font-bold text-accent mt-12 mb-6">5. Purpose of Data Processing</h2>
              <p>Personal data can be used to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Respond to inquiries</li>
                <li>Schedule calls or consultations</li>
                <li>Provide requested content or updates</li>
                <li>Improve website performance</li>
                <li>Maintain website security</li>
                <li>Comply with legal obligations</li>
              </ul>
              <p>Personal data is not sold, rented, or traded.</p>

              <h2 className="text-2xl font-bold text-accent mt-12 mb-6">6. International Data Transfers</h2>
              <p>
                As this website operates globally, personal data can be processed or stored in countries outside your country of residence. Where applicable under GDPR, appropriate safeguards such as standard contractual clauses or reputable service providers with compliant data protection standards are relied upon.
              </p>

              <h2 className="text-2xl font-bold text-accent mt-12 mb-6">7. Data Retention</h2>
              <p>Personal data is retained only for as long as necessary to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Fulfill the purpose for which it was collected</li>
                <li>Comply with legal obligations</li>
                <li>Resolve disputes</li>
                <li>Enforce agreements</li>
              </ul>
              <p>If you request deletion, data will be deleted unless retention is legally required.</p>

              <h2 className="text-2xl font-bold text-accent mt-12 mb-6">8. Your Data Protection Rights</h2>
              <p>Depending on your jurisdiction, you have some or all of these rights:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Access your personal data</li>
                <li>Rectify inaccurate data</li>
                <li>Request erasure</li>
                <li>Restrict processing</li>
                <li>Object to processing</li>
                <li>Request data portability</li>
                <li>Withdraw consent at any time</li>
              </ul>
              <p>To exercise these rights, contact: <a href="mailto:contact@anjanipandey.com" className="text-accent hover:underline">contact@anjanipandey.com</a></p>
              <p>
                If you are located in the EEA or UK, you also have the right to lodge a complaint with your local supervisory authority.
              </p>

              <h2 className="text-2xl font-bold text-accent mt-12 mb-6">9. Cookies and Analytics</h2>
              <p>
                <strong>Google Analytics</strong> counts visits and shows which pages are read. In the EEA, the United Kingdom and Switzerland, it sets no cookies unless you press Accept on the cookie banner. In other countries, its cookies are on from your first visit unless you press Decline. Without cookies, it still sends Google basic signals, such as the page viewed.
              </p>
              <p>
                <strong>Microsoft Clarity</strong> records how you move, click and scroll, through heatmaps and session recordings. It runs only if you press Accept, wherever you are. What you type into forms, and everything in the chat assistant window, is hidden before Clarity receives the recording. Microsoft also processes this data, as described in the <a href="https://www.microsoft.com/privacy/privacystatement" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Microsoft Privacy Statement</a>.
              </p>
              <p>
                <strong>My own visit count</strong> covers The OS page and the Work with me page. It notes the page, the link you came from and clicks on the main buttons. It keeps a random ID in your browser only if you press Accept.
              </p>
              <p>
                I use all of these to improve this website, not for advertising. This website also stores your cookie choice in your browser.
              </p>
              <p>
                You can change your choice at any time:{' '}
                <button type="button" onClick={() => window.dispatchEvent(new Event('ap-cookie-choice'))} className="font-bold text-accent underline underline-offset-4">
                  Change my cookie choice
                </button>
              </p>

              <h2 className="text-2xl font-bold text-accent mt-12 mb-6">10. Data Security</h2>
              <p>
                Reasonable administrative, technical, and physical safeguards are implemented to protect personal data.
              </p>
              <p>
                However, no online transmission method is completely secure. Users submit data at their own discretion.
              </p>

              <h2 className="text-2xl font-bold text-accent mt-12 mb-6">11. Third-Party Service Providers</h2>
              <p>The website can use third-party services such as:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Vercel: hosting and server logs</li>
                <li>Neon and Supabase: databases for form answers, sign-ups, comments, chat messages and my own visit count</li>
                <li>Google: Analytics, page fonts, and Google Sheets for AI check and team check answers</li>
                <li>Microsoft: Clarity recordings, only if you press Accept</li>
                <li>Cal.com: booking calls. Its calendar loads on the booking page and can set its own cookies</li>
                <li>Resend: sending email and keeping the email list</li>
                <li>Cloudflare: the robot check on the Starter Kit form</li>
                <li>AI chat assistant: Google's Gemini API processes the messages you type into the chat assistant to generate replies</li>
              </ul>
              <p>
                The chat assistant is an AI, not a person. Please do not type personal or confidential details into it.
              </p>
              <p>
                These providers process data solely to support website functionality and are expected to maintain appropriate data protection standards.
              </p>

              <h2 className="text-2xl font-bold text-accent mt-12 mb-6">12. Children’s Privacy</h2>
              <p>
                This website is not intended for individuals under 18 years of age. Personal data from minors is not knowingly collected.
              </p>

              <h2 className="text-2xl font-bold text-accent mt-12 mb-6">13. Updates to This Policy</h2>
              <p>
                This Privacy Policy can be updated from time to time. The effective date will reflect the latest revision.
              </p>
              <p>
                Continued use of the website constitutes acceptance of updates.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
