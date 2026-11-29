import { useState } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { UI_COPY, t } from '../data/translations';
import type { Lang } from '../types/bharat';
import { buildPath } from '../utils/routing';

interface PageProps {
  lang: Lang;
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function AboutPage({ lang, currentPath, onNavigate }: PageProps) {
  const title =
    lang === 'hi'
      ? 'हमारे बारे में – भारत क्विज़वर्स'
      : 'About Us – Bharat QuizVerse';
  const desc =
    lang === 'hi'
      ? 'भारत क्विज़वर्स के उद्देश्य, द्विभाषी संपादकीय मानकों और शैक्षिक प्रश्नोत्तरी मंच के बारे में जानें।'
      : 'Learn about Bharat QuizVerse, our bilingual editorial standards, and our mission to make Indian knowledge engaging and accessible.';

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead title={title} description={desc} lang={lang} pathname={currentPath} />
      <Breadcrumbs
        lang={lang}
        items={[{ label: t(UI_COPY.footer.links.about, lang) }]}
        onNavigate={onNavigate}
      />

      <h1
        className="text-3xl font-bold text-[#0F2347] sm:text-4xl"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {t(UI_COPY.footer.links.about, lang)}
      </h1>

      <div className="mt-6 max-w-prose space-y-5 text-base leading-[1.8] text-slate-700">
        {lang === 'hi' ? (
          <>
            <p>
              <strong>भारत क्विज़वर्स (Bharat QuizVerse)</strong> एक स्वतंत्र द्विभाषी भारतीय ज्ञान
              एवं प्रश्नोत्तरी मंच है, जिसे छात्रों, प्रतियोगी परीक्षा अभ्यर्थियों और भारत की विविध
              संस्कृति के प्रति जिज्ञासु पाठकों के लिए तैयार किया गया है।
            </p>
            <h2 className="pt-2 text-2xl font-bold text-[#0F2347]">हमारा उद्देश्य</h2>
            <p>
              हमारा मानना है कि भारत के राज्यों, ऐतिहासिक स्मारकों, भूगोल, पर्वों और क्षेत्रीय व्यंजनों
              को सीखना केवल रटने तक सीमित नहीं होना चाहिए। इसलिए हम हर क्विज़ प्रश्न के साथ स्पष्ट
              व्याख्या और उससे जुड़ा एक विस्तृत ज्ञान लेख प्रस्तुत करते हैं।
            </p>
            <h2 className="pt-2 text-2xl font-bold text-[#0F2347]">द्विभाषी और तथ्यपरक सामग्री</h2>
            <p>
              सभी मुख्य क्विज़ और ज्ञान केंद्र के लेख हिंदी और अंग्रेजी दोनों भाषाओं में स्वतंत्र रूप से
              तैयार और संपादित किए जाते हैं, ताकि भाषा सीखने की राह में बाधा न बने।
            </p>
          </>
        ) : (
          <>
            <p>
              <strong>Bharat QuizVerse</strong> is an independent bilingual Indian knowledge and
              quiz platform built for students, competitive exam aspirants, educators, and anyone
              curious about India’s geography, heritage, and living traditions.
            </p>
            <h2 className="pt-2 text-2xl font-bold text-[#0F2347]">Our Mission</h2>
            <p>
              Learning about India’s 28 states, architectural monuments, classical arts, and regional
              cuisine works best when active recall meets clear context. Every quiz question on
              Bharat QuizVerse pairs instant feedback with concise explanations and links to deeper
              reference guides in our Knowledge Hub.
            </p>
            <h2 className="pt-2 text-2xl font-bold text-[#0F2347]">Editorial Standards</h2>
            <p>
              Each article and question bank entry is written and reviewed separately in both English
              and Hindi to ensure factual accuracy, respectful cultural nuance, and clean readability
              on mobile and desktop devices.
            </p>
          </>
        )}
      </div>
    </article>
  );
}

export function ContactPage({ lang, currentPath, onNavigate }: PageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(UI_COPY.contact.topics[lang][0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const title =
    lang === 'hi'
      ? 'संपर्क करें – भारत क्विज़वर्स'
      : 'Contact Us – Bharat QuizVerse';
  const desc = t(UI_COPY.contact.subtitle, lang);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) {
      nextErrors.name = t(UI_COPY.contact.errors.name, lang);
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = t(UI_COPY.contact.errors.email, lang);
    }
    if (message.trim().length < 10) {
      nextErrors.message = t(UI_COPY.contact.errors.message, lang);
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead title={title} description={desc} lang={lang} pathname={currentPath} />
      <Breadcrumbs
        lang={lang}
        items={[{ label: t(UI_COPY.footer.links.contact, lang) }]}
        onNavigate={onNavigate}
      />

      <div className="max-w-2xl">
        <h1
          className="text-3xl font-bold text-[#0F2347] sm:text-4xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {t(UI_COPY.contact.title, lang)}
        </h1>
        <p className="mt-3 text-base text-slate-600">{desc}</p>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-12">
        <div className="md:col-span-7">
          {submitted ? (
            <div
              role="status"
              className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8"
            >
              <div className="flex items-center gap-2 text-emerald-800">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                <h2 className="text-lg font-bold">{t(UI_COPY.contact.successTitle, lang)}</h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-emerald-900">
                {t(UI_COPY.contact.successDesc, lang)}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
                className="mt-5 rounded-lg bg-[#0F2347] px-4 py-2 text-sm font-semibold text-white hover:bg-[#173363]"
              >
                {t(UI_COPY.contact.sendAnother, lang)}
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-semibold text-[#0F2347]"
                >
                  {t(UI_COPY.contact.nameLabel, lang)}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F2347] focus:border-[#D96B12] focus:outline-none"
                />
                {errors.name ? (
                  <p className="mt-1 text-xs font-medium text-red-700">{errors.name}</p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-semibold text-[#0F2347]"
                >
                  {t(UI_COPY.contact.emailLabel, lang)}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F2347] focus:border-[#D96B12] focus:outline-none"
                />
                {errors.email ? (
                  <p className="mt-1 text-xs font-medium text-red-700">{errors.email}</p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-sm font-semibold text-[#0F2347]"
                >
                  {t(UI_COPY.contact.topicLabel, lang)}
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F2347] focus:border-[#D96B12] focus:outline-none"
                >
                  {UI_COPY.contact.topics[lang].map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-semibold text-[#0F2347]"
                >
                  {t(UI_COPY.contact.messageLabel, lang)}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F2347] focus:border-[#D96B12] focus:outline-none"
                />
                {errors.message ? (
                  <p className="mt-1 text-xs font-medium text-red-700">{errors.message}</p>
                ) : null}
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-[#D96B12] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B85408]"
              >
                {t(UI_COPY.contact.submitBtn, lang)}
              </button>
            </form>
          )}
        </div>

        <aside className="md:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-[#FAFAF8] p-6">
            <div className="flex items-center gap-2 text-[#0F2347]">
              <Mail className="h-5 w-5 text-[#D96B12]" aria-hidden="true" />
              <h2 className="text-base font-bold">
                {lang === 'hi' ? 'संपादकीय संपर्क' : 'Editorial Desk'}
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {lang === 'hi'
                ? 'यदि आपको किसी प्रश्न, ऐतिहासिक तिथि या हिंदी अनुवाद में सुधार का सुझाव देना हो, तो कृपया इस फ़ॉर्म के माध्यम से लिखें।'
                : 'For factual clarifications, bilingual translation feedback, or suggestions for new Indian states, monuments, or cuisine topics, please reach us using this form or at editorial@bharatquizverse.in.'}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

export function PrivacyPolicyPage({ lang, currentPath, onNavigate }: PageProps) {
  const title =
    lang === 'hi'
      ? 'गोपनीयता नीति – भारत क्विज़वर्स'
      : 'Privacy Policy – Bharat QuizVerse';
  const desc =
    lang === 'hi'
      ? 'भारत क्विज़वर्स की गोपनीयता नीति, स्थानीय ब्राउज़र स्टोरेज और कुकीज़ संबंधी जानकारी।'
      : 'Privacy Policy for Bharat QuizVerse explaining browser storage, cookies, and future third-party advertising transparency.';

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead title={title} description={desc} lang={lang} pathname={currentPath} />
      <Breadcrumbs
        lang={lang}
        items={[{ label: t(UI_COPY.footer.links.privacy, lang) }]}
        onNavigate={onNavigate}
      />

      <h1
        className="text-3xl font-bold text-[#0F2347] sm:text-4xl"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {t(UI_COPY.footer.links.privacy, lang)}
      </h1>
      <p className="mt-2 text-xs text-slate-500">
        {lang === 'hi' ? 'अंतिम अद्यतन: नवंबर 2026' : 'Last updated: November 2026'}
      </p>

      <div className="mt-6 max-w-prose space-y-5 text-base leading-[1.8] text-slate-700">
        {lang === 'hi' ? (
          <>
            <p>
              भारत क्विज़वर्स उपयोगकर्ताओं की गोपनीयता का सम्मान करता है। यह वेबसाइट बिना किसी खाते या
              लॉगिन के सभी क्विज़ और ज्ञान लेख निःशुल्क उपलब्ध कराती है।
            </p>
            <h2 className="pt-2 text-xl font-bold text-[#0F2347]">ब्राउज़र डेटा और स्थानीय संग्रहण</h2>
            <p>
              दैनिक चैलेंज का स्कोर केवल आपके अपने ब्राउज़र के लोकल स्टोरेज (localStorage) में सहेजा
              जाता है ताकि आप अपनी दैनिक प्रगति देख सकें। यह डेटा हमारे सर्वर पर नहीं भेजा जाता।
            </p>
            <h2 className="pt-2 text-xl font-bold text-[#0F2347]">विज्ञापन और तृतीय-पक्ष कुकीज़</h2>
            <p>
              भविष्य में यदि वेबसाइट पर Google AdSense या समकक्ष विज्ञापन सेवाएं जोड़ी जाती हैं, तो
              तृतीय-पक्ष विक्रेता प्रासंगिक विज्ञापन दिखाने के लिए कुकीज़ का उपयोग कर सकते हैं। उपयोगकर्ता
              अपनी ब्राउज़र सेटिंग्स से कुकीज़ को नियंत्रित या बंद कर सकते हैं।
            </p>
          </>
        ) : (
          <>
            <p>
              Bharat QuizVerse respects reader privacy. You can read every Knowledge Hub guide and
              play all interactive quizzes without registering an account or submitting personal
              credentials.
            </p>
            <h2 className="pt-2 text-xl font-bold text-[#0F2347]">Local Browser Storage</h2>
            <p>
              Your Daily India Challenge completion status is stored strictly inside your own
              browser’s <code>localStorage</code> so you can track daily progress. We do not sell or
              share personal browsing profiles.
            </p>
            <h2 className="pt-2 text-xl font-bold text-[#0F2347]">Advertising & Cookies Notice</h2>
            <p>
              Bharat QuizVerse includes designated responsive areas reserved for future advertising
              integrations such as Google AdSense. When active, third-party ad vendors may use
              cookies to serve ads based on prior visits. Users may manage cookie preferences
              directly within their browser settings.
            </p>
          </>
        )}
      </div>
    </article>
  );
}

export function DisclaimerPage({ lang, currentPath, onNavigate }: PageProps) {
  const title =
    lang === 'hi'
      ? 'अस्वीकरण – भारत क्विज़वर्स'
      : 'Disclaimer – Bharat QuizVerse';
  const desc =
    lang === 'hi'
      ? 'भारत क्विज़वर्स पर प्रकाशित शैक्षिक सामग्री और सामान्य ज्ञान क्विज़ के लिए अस्वीकरण।'
      : 'Editorial and educational disclaimer for quizzes and informational articles published on Bharat QuizVerse.';

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead title={title} description={desc} lang={lang} pathname={currentPath} />
      <Breadcrumbs
        lang={lang}
        items={[{ label: t(UI_COPY.footer.links.disclaimer, lang) }]}
        onNavigate={onNavigate}
      />

      <h1
        className="text-3xl font-bold text-[#0F2347] sm:text-4xl"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {t(UI_COPY.footer.links.disclaimer, lang)}
      </h1>

      <div className="mt-6 max-w-prose space-y-5 text-base leading-[1.8] text-slate-700">
        {lang === 'hi' ? (
          <>
            <p>
              भारत क्विज़वर्स पर दी गई सभी प्रश्नोत्तरी और ज्ञान लेख केवल सामान्य शैक्षिक और जानकारी के
              उद्देश्य से प्रकाशित किए जाते हैं।
            </p>
            <p>
              यद्यपि हम ऐतिहासिक तिथियों, राज्य राजधानियों, स्मारकों और सांस्कृतिक तथ्यों को पूर्णतः
              सटीक रखने का हर संभव प्रयास करते हैं, फिर भी आधिकारिक परीक्षाओं या सरकारी संदर्भों के
              लिए संबंधित आधिकारिक स्रोतों से पुष्टि करने की सलाह दी जाती है।
            </p>
          </>
        ) : (
          <>
            <p>
              All quizzes, explanations, and educational articles published on Bharat QuizVerse are
              provided strictly for general informational and learning purposes.
            </p>
            <p>
              While our editorial team strives for accuracy across Indian geography, constitutional
              dates, monuments, and cultural traditions, readers preparing for formal examinations
              should cross-check statutory updates against official government publications.
            </p>
          </>
        )}
      </div>
    </article>
  );
}

export function TermsPage({ lang, currentPath, onNavigate }: PageProps) {
  const title =
    lang === 'hi'
      ? 'उपयोग की शर्तें – भारत क्विज़वर्स'
      : 'Terms of Use – Bharat QuizVerse';
  const desc =
    lang === 'hi'
      ? 'भारत क्विज़वर्स वेबसाइट और शैक्षिक सामग्री के उपयोग की शर्तें।'
      : 'Terms of Use governing access to Bharat QuizVerse quizzes and Knowledge Hub articles.';

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead title={title} description={desc} lang={lang} pathname={currentPath} />
      <Breadcrumbs
        lang={lang}
        items={[{ label: t(UI_COPY.footer.links.terms, lang) }]}
        onNavigate={onNavigate}
      />

      <h1
        className="text-3xl font-bold text-[#0F2347] sm:text-4xl"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {t(UI_COPY.footer.links.terms, lang)}
      </h1>

      <div className="mt-6 max-w-prose space-y-5 text-base leading-[1.8] text-slate-700">
        {lang === 'hi' ? (
          <>
            <p>
              भारत क्विज़वर्स का उपयोग करके आप इन शर्तों से सहमत होते हैं कि आप इस मंच की शैक्षिक सामग्री
              का उपयोग व्यक्तिगत अध्ययन, कक्षा अभ्यास और सामान्य ज्ञान बढ़ाने के लिए करेंगे।
            </p>
            <h2 className="pt-2 text-xl font-bold text-[#0F2347]">सामग्री का उपयोग</h2>
            <p>
              वेबसाइट के मूल लेखों और प्रश्न संग्रह का व्यावसायिक पुनर्प्रकाशन बिना पूर्व अनुमति के
              प्रतिबंधित है।
            </p>
          </>
        ) : (
          <>
            <p>
              By accessing Bharat QuizVerse, you agree to use our quizzes and educational articles
              for lawful personal study, classroom reference, and non-commercial knowledge sharing.
            </p>
            <h2 className="pt-2 text-xl font-bold text-[#0F2347]">Intellectual Property</h2>
            <p>
              Original bilingual articles, explanations, and curated quiz sets belong to Bharat
              QuizVerse and may not be scraped or republished commercially without permission.
            </p>
          </>
        )}
      </div>
    </article>
  );
}

export function NotFoundPage({ lang, currentPath, onNavigate }: PageProps) {
  const title =
    lang === 'hi'
      ? 'पृष्ठ नहीं मिला – भारत क्विज़वर्स'
      : 'Page Not Found – Bharat QuizVerse';
  const desc =
    lang === 'hi'
      ? 'आप जिस पृष्ठ की तलाश कर रहे हैं वह उपलब्ध नहीं है।'
      : 'The requested page could not be found on Bharat QuizVerse.';

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <SeoHead title={title} description={desc} lang={lang} pathname={currentPath} />
      <div className="rounded-2xl border border-slate-200 bg-[#FAFAF8] p-8 text-center">
        <h1
          className="text-3xl font-bold text-[#0F2347]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {lang === 'hi' ? '404 — पृष्ठ नहीं मिला' : '404 — Page Not Found'}
        </h1>
        <p className="mt-3 text-sm text-slate-600">{desc}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={buildPath('/', lang)}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(buildPath('/', lang));
            }}
            className="rounded-lg bg-[#0F2347] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#173363]"
          >
            {t(UI_COPY.breadcrumbs.home, lang)}
          </a>
          <a
            href={buildPath('/quiz', lang)}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(buildPath('/quiz', lang));
            }}
            className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0F2347] hover:border-[#D96B12]"
          >
            {t(UI_COPY.nav.quizzes, lang)}
          </a>
        </div>
      </div>
    </div>
  );
}
