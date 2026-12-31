import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function PrivacyPolicy() {
  // Form notices link to /privacy#india; the page renders after load, so jump there once it exists.
  useEffect(() => {
    if (window.location.hash === '#india') document.getElementById('india')?.scrollIntoView();
  }, []);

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
              <p className="font-bold">Effective Date: 31 December 2026</p>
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

              <h2 id="india" className="text-2xl font-bold text-accent mt-12 mb-6 scroll-mt-28">4A. Privacy Notice for India</h2>
              <p>
                This notice is for people in India, under the Digital Personal Data Protection Act, 2023.{' '}
                <a href="#hindi" lang="hi" className="text-accent underline underline-offset-4">हिंदी में पढ़ें</a>. For any other Indian language, write to me and I will send it to you.
              </p>
              <p>This is what I collect, and why:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Email list:</strong> your email, to send the essays you signed up for</li>
                <li><strong>Guides and the Starter Kit:</strong> your email and, if you give it, your role, to send what you asked for</li>
                <li><strong>Contact, workshop and booking forms:</strong> your name, email, company and message, to reply and plan the work</li>
                <li><strong>AI check, team check and cost calculator:</strong> your answers and contact details, to write your report and reply</li>
                <li><strong>Chat assistant:</strong> your messages, and your email if you leave it, to answer you and improve the assistant</li>
                <li><strong>Comments:</strong> your name, website and comment, which are public, and your email, which is not</li>
              </ul>
              <p>
                <strong>Your rights.</strong> You can ask what I hold about you and who has received it. You can ask me to correct, complete, update or delete it. You can also nominate someone to use these rights if you die or become unable to.
              </p>
              <p>
                <strong>Withdrawing your consent.</strong> Write to <a href="mailto:contact@anjanipandey.com" className="text-accent hover:underline">contact@anjanipandey.com</a> from the email address you gave me. For the email list, use the unsubscribe link in any email. For cookies, use the button in section 9.
              </p>
              <p>
                <strong>Questions and complaints (grievances).</strong> Your privacy contact is Anjani Pandey. Write to <a href="mailto:contact@anjanipandey.com" className="text-accent hover:underline">contact@anjanipandey.com</a>. I reply within 30 days. From 13 May 2027, if my reply doesn't settle it, you can also complain to the Data Protection Board of India.
              </p>
              <p>
                <strong>If there is a data breach.</strong> If a breach affects your personal data, I tell you without delay. I explain what happened, what it means for you, what I am doing and what you can do.
              </p>

              <div id="hindi" lang="hi" className="scroll-mt-28 border-l-2 border-border pl-6">
                <h3 className="text-xl font-bold text-accent mt-12 mb-4">भारत के लिए गोपनीयता सूचना</h3>
                <p>यह सूचना भारत में रहने वाले लोगों के लिए है। यह डिजिटल पर्सनल डेटा प्रोटेक्शन एक्ट, 2023 के तहत दी गई है।</p>
                <p>मैं कौन सी जानकारी लेता हूँ, और क्यों:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>ईमेल सूची:</strong> आपका ईमेल, ताकि आपको वे लेख भेज सकूँ जिनके लिए आपने नाम लिखवाया है</li>
                  <li><strong>गाइड और स्टार्टर किट:</strong> आपका ईमेल, और अगर आप बताएँ तो आपका पद, ताकि आपकी माँगी हुई चीज़ भेज सकूँ</li>
                  <li><strong>संपर्क, वर्कशॉप और बुकिंग फ़ॉर्म:</strong> आपका नाम, ईमेल, कंपनी और संदेश, ताकि जवाब दे सकूँ और काम की योजना बना सकूँ</li>
                  <li><strong>AI जाँच, टीम जाँच और लागत कैलकुलेटर:</strong> आपके जवाब और संपर्क जानकारी, ताकि आपकी रिपोर्ट बना सकूँ और जवाब दे सकूँ</li>
                  <li><strong>चैट सहायक:</strong> आपके संदेश, और अगर आप दें तो आपका ईमेल, ताकि आपको जवाब मिल सके और सहायक बेहतर हो सके</li>
                  <li><strong>टिप्पणियाँ:</strong> आपका नाम, वेबसाइट और टिप्पणी, जो सबको दिखती हैं, और आपका ईमेल, जो किसी को नहीं दिखता</li>
                </ul>
                <p><strong>आपके अधिकार।</strong> आप पूछ सकते हैं कि मेरे पास आपकी कौन सी जानकारी है और वह किसे दी गई है। आप उसे ठीक करवा सकते हैं, पूरी करवा सकते हैं, अपडेट करवा सकते हैं या हटवा सकते हैं। आप किसी व्यक्ति को नामित भी कर सकते हैं, जो आपकी मृत्यु होने पर या आपके असमर्थ होने पर इन अधिकारों का उपयोग करे।</p>
                <p><strong>सहमति वापस लेना।</strong> जिस ईमेल पते से आपने जानकारी दी थी, उसी से <a href="mailto:contact@anjanipandey.com" className="text-accent hover:underline">contact@anjanipandey.com</a> पर लिखें। ईमेल सूची के लिए किसी भी ईमेल में दिए गए unsubscribe लिंक को दबाएँ। कुकी के लिए भाग 9 का बटन दबाएँ।</p>
                <p><strong>सवाल और शिकायत।</strong> अंजनी पांडेय को <a href="mailto:contact@anjanipandey.com" className="text-accent hover:underline">contact@anjanipandey.com</a> पर लिखें। मैं 30 दिन के अंदर जवाब देता हूँ। अगर मेरे जवाब से बात न सुलझे, तो 13 मई 2027 से आप भारत के डेटा प्रोटेक्शन बोर्ड में भी शिकायत कर सकते हैं।</p>
                <p><strong>अगर डेटा लीक हो जाए।</strong> अगर किसी लीक का असर आपकी जानकारी पर पड़ता है, तो मैं आपको बिना देरी के बताता हूँ। मैं बताता हूँ कि क्या हुआ, आप पर क्या असर हो सकता है, मैं क्या कर रहा हूँ और आप क्या कर सकते हैं।</p>
              </div>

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
              <p>These are the usual periods:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Form answers, chats, bookings and messages: up to 2 years after we were last in touch</li>
                <li>Email list: until you unsubscribe, and then up to 1 year as a record</li>
                <li>Comments: until you ask me to remove them</li>
                <li>Client work and invoices: as long as contracts and tax law require</li>
              </ul>
              <p>If you request deletion, data will be deleted unless retention is legally required. Indian rules can require some records to be kept for at least 1 year.</p>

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
                <strong>Google Analytics</strong> counts visits and shows which pages are read. It runs only if you press Accept on the cookie banner, wherever you are. Before that, it sets no cookies and sends nothing to Google.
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
                <li>Notion: my private list of enquiries and follow-ups</li>
                <li>Anthropic: the Claude AI assistant, which helps me sort enquiries and draft replies</li>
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
                If I want to use your details for a new purpose, I ask you first.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
