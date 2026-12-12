import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Mail,
  Scale,
  ShieldCheck,
} from 'lucide-react';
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
      ? 'भारत क्विज़वर्स के उद्देश्य, तीन-स्तरीय अध्ययन पद्धति, द्विभाषी संपादकीय मानकों और भारतीय ज्ञान मंच के बारे में विस्तार से जानें।'
      : 'Learn about Bharat QuizVerse, our three-level curriculum design, bilingual English & Hindi editorial workflow, and educational mission.';

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead title={title} description={desc} lang={lang} pathname={currentPath} />
      <Breadcrumbs
        lang={lang}
        items={[{ label: t(UI_COPY.footer.links.about, lang) }]}
        onNavigate={onNavigate}
      />

      <header className="rounded-2xl border border-amber-200/80 bg-gradient-to-r from-[#FFF7ED] via-white to-[#EEF2FF] p-6 sm:p-8">
        <h1
          className="text-3xl font-bold text-[#0F2347] sm:text-4xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {t(UI_COPY.footer.links.about, lang)}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">{desc}</p>
      </header>

      <div className="mt-8 max-w-prose space-y-6 text-base leading-[1.8] text-slate-700">
        {lang === 'hi' ? (
          <>
            <p>
              <strong>भारत क्विज़वर्स (Bharat QuizVerse)</strong> एक स्वतंत्र द्विभाषी भारतीय ज्ञान
              एवं इंटरैक्टिव प्रश्नोत्तरी मंच है, जिसे विद्यालयी छात्रों, प्रतियोगी परीक्षा अभ्यर्थियों
              (UPSC, SSC, राज्य PSC), शिक्षकों और भारत की विविधता के प्रति जिज्ञासु पाठकों के लिए तैयार
              किया गया है।
            </p>

            <h2 className="pt-2 text-2xl font-bold text-[#0F2347]">हमारा उद्देश्य और शिक्षण दृष्टिकोण</h2>
            <p>
              भारत के 28 राज्यों, 8 केंद्र शासित प्रदेशों, हजारों वर्षों के स्थापत्य इतिहास, शास्त्रीय
              नृत्य-संगीत और क्षेत्रीय व्यंजनों को समझना केवल तथ्य रटने से नहीं होता। हमारा मानना है कि
              जब <strong>सक्रिय स्मरण (Active Recall)</strong> को सुव्यवस्थित संदर्भ लेखों के साथ जोड़ा
              जाता है, तब सीखना स्थायी और आनंददायक बन जाता है। इसलिए प्रत्येक क्विज़ प्रश्न में तुरंत
              व्याख्या के साथ ज्ञान केंद्र (Knowledge Hub) के संबंधित लेख का सीधा लिंक दिया जाता है।
            </p>

            <h2 className="pt-2 text-2xl font-bold text-[#0F2347]">तीन-स्तरीय पाठ्यक्रम संरचना</h2>
            <ul className="space-y-2 rounded-xl border border-slate-200 bg-[#FAFAF8] p-5 text-sm leading-relaxed">
              <li>
                <strong>स्तर 1 · प्रारंभिक (Beginner):</strong> प्रमुख राज्य व राजधानियां, विश्व-प्रसिद्ध
                स्मारक, मुख्य फसल त्योहार और राज्यों के लोकप्रिय पारंपरिक व्यंजन।
              </li>
              <li>
                <strong>स्तर 2 · मध्यम (Intermediate):</strong> नदी तंत्र, पश्चिमी व पूर्वी घाट,
                राजवंशीय मंदिर स्थापत्य, हिंदुस्तानी-कर्नाटक संगीत और GI-टैग हथकरघा विरासत।
              </li>
              <li>
                <strong>स्तर 3 · उन्नत (Advanced):</strong> संवैधानिक विकास, नाट्यशास्त्र का नवरस
                सिद्धांत, नागर-द्रविड़-वेसर मंदिर शैलियां, 11 शास्त्रीय भाषाएं और यूनेस्को अमूर्त
                विरासत।
              </li>
            </ul>

            <h2 className="pt-2 text-2xl font-bold text-[#0F2347]">द्विभाषी संपादकीय मानक</h2>
            <p>
              भारत क्विज़वर्स पर सभी क्विज़ प्रश्न, ज्ञान केंद्र के लेख और भारतीय संस्कृति अध्ययन अध्याय
              हिंदी और अंग्रेजी दोनों भाषाओं में अलग से लिखे और सत्यापित किए जाते हैं। भौगोलिक व ऐतिहासिक
              तथ्यों के लिए NCERT पाठ्यपुस्तकों, भारतीय पुरातत्व सर्वेक्षण (ASI), भारतीय संविधान और
              जनगणना/प्रशासनिक अभिलेखों को आधार बनाया जाता है।
            </p>

            <h2 className="pt-2 text-2xl font-bold text-[#0F2347]">निजता-प्रथम और निःशुल्क पहुंच</h2>
            <p>
              यह मंच बिना किसी अनिवार्य साइन-अप या लॉगिन के निःशुल्क उपलब्ध है। आपकी क्विज़ प्रगति,
              दैनिक चैलेंज स्ट्रीक और संस्कृति अध्ययन स्थिति पूरी तरह आपके अपने ब्राउज़र में सुरक्षित रहती
              है।
            </p>
          </>
        ) : (
          <>
            <p>
              <strong>Bharat QuizVerse</strong> is an independent bilingual Indian knowledge and
              interactive quiz platform created for school learners, competitive exam aspirants,
              educators, families, and readers curious about India’s living heritage.
            </p>

            <h2 className="pt-2 text-2xl font-bold text-[#0F2347]">Our Educational Mission</h2>
            <p>
              Mastering India’s 28 states and 8 union territories, architectural eras, classical
              traditions, river systems, and regional cuisines should never feel like dry rote
              memorization. Bharat QuizVerse pairs <strong>active recall quizzes</strong> with deep
              editorial context: every question offers immediate explanations and links directly to a
              structured Knowledge Hub reference guide.
            </p>

            <h2 className="pt-2 text-2xl font-bold text-[#0F2347]">Three-Level Learning Architecture</h2>
            <ul className="space-y-2 rounded-xl border border-slate-200 bg-[#FAFAF8] p-5 text-sm leading-relaxed">
              <li>
                <strong>Level 1 · Beginner:</strong> Essential state capitals, iconic monuments,
                harvest festivals, and signature state dishes.
              </li>
              <li>
                <strong>Level 2 · Intermediate:</strong> Perennial vs. monsoon river systems, Western
                and Eastern Ghats, dynastic stone engineering, Hindustani and Carnatic music, and
                GI-tagged handlooms.
              </li>
              <li>
                <strong>Level 3 · Advanced:</strong> Constitutional milestones, Natyashastra Navarasa
                aesthetics, Nagara-Dravida-Vesara temple schools, India’s 11 Classical Languages, and
                UNESCO Intangible Cultural Heritage.
              </li>
            </ul>

            <h2 className="pt-2 text-2xl font-bold text-[#0F2347]">Bilingual Editorial Standards</h2>
            <p>
              Every question bank entry, Knowledge Hub guide, and Indian Culture Study lesson is
              authored and verified independently in both English and Hindi so learners can switch
              languages mid-session without losing progress. Core factual references are aligned with
              Indian constitutional documents, NCERT curricula, Archaeological Survey of India (ASI)
              records, and UNESCO heritage listings.
            </p>

            <h2 className="pt-2 text-2xl font-bold text-[#0F2347]">Open Access Without Barriers</h2>
            <p>
              All Knowledge Hub guides, Indian Culture study lessons, and interactive quizzes are
              accessible without accounts or paywalls. Quiz scores, completed study modules, and Daily
              Challenge streaks remain privately inside your own browser.
            </p>
          </>
        )}
      </div>

      <div className="mt-10 flex flex-wrap gap-3 border-t border-slate-200 pt-6">
        <a
          href={buildPath('/knowledge', lang)}
          onClick={(e) => handleNav(e, buildPath('/knowledge', lang))}
          className="btn-3d-navy inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white"
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          <span>{t(UI_COPY.hero.secondaryCta, lang)}</span>
        </a>
        <a
          href={buildPath('/culture-study', lang)}
          onClick={(e) => handleNav(e, buildPath('/culture-study', lang))}
          className="btn-3d-saffron inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white"
        >
          <span>{t(UI_COPY.hero.cultureCta, lang)}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

export function ContactPage({ lang, currentPath, onNavigate }: PageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topicIndex, setTopicIndex] = useState(0);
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

      <div className="rounded-2xl border border-indigo-100 bg-gradient-to-r from-[#FFF7ED] via-white to-[#EEF2FF] p-6 sm:p-8">
        <div className="max-w-2xl">
          <h1
            className="text-3xl font-bold text-[#0F2347] sm:text-4xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t(UI_COPY.contact.title, lang)}
          </h1>
          <p className="mt-3 text-base text-slate-600">{desc}</p>
        </div>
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
                className="btn-3d-navy mt-5 rounded-lg px-4 py-2 text-sm font-semibold text-white"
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
                  value={topicIndex}
                  onChange={(e) => setTopicIndex(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F2347] focus:border-[#D96B12] focus:outline-none"
                >
                  {UI_COPY.contact.topics[lang].map((item, idx) => (
                    <option key={item} value={idx}>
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
                className="btn-3d-saffron inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white"
              >
                {t(UI_COPY.contact.submitBtn, lang)}
              </button>
            </form>
          )}
        </div>

        <aside className="space-y-4 md:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-[#FAFAF8] p-6">
            <div className="flex items-center gap-2 text-[#0F2347]">
              <Mail className="h-5 w-5 text-[#D96B12]" aria-hidden="true" />
              <h2 className="text-base font-bold">
                {lang === 'hi' ? 'संपादकीय संपर्क एवं समीक्षा' : 'Editorial Desk & Corrections'}
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {lang === 'hi'
                ? 'यदि आपको किसी राज्य राजधानी, ऐतिहासिक तिथि, यूनेस्को विरासत या हिंदी अनुवाद में सुधार का सुझाव देना हो, तो कृपया प्रश्न आईडी या लेख शीर्षक का उल्लेख करते हुए संदेश भेजें।'
                : 'For factual clarifications, bilingual translation improvements, or classroom topic requests, include the article title or quiz question ID in your note or write to editorial@bharatquizverse.in.'}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-sm font-bold text-[#0F2347]">
              {lang === 'hi' ? 'अक्सर पूछे जाने वाले विषय' : 'What Readers Commonly Suggest'}
            </h3>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-600">
              <li>
                {lang === 'hi'
                  ? '• नए राज्यों, जिलों और राष्ट्रीय उद्यानों पर स्तरवार प्रश्न'
                  : '• Additional leveled questions on Indian national parks and rivers'}
              </li>
              <li>
                {lang === 'hi'
                  ? '• क्षेत्रीय त्योहारों व हस्तशिल्प के लिए संस्कृति अध्ययन अध्याय'
                  : '• New Indian Culture study modules for folk crafts and regional festivals'}
              </li>
              <li>
                {lang === 'hi'
                  ? '• विद्यालयी प्रश्नोत्तरी आयोजनों के लिए हिंदी शब्दावली सुझाव'
                  : '• Hindi terminology refinements for school and competitive quizzes'}
              </li>
            </ul>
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
      ? 'भारत क्विज़वर्स की विस्तृत गोपनीयता नीति: स्थानीय ब्राउज़र स्टोरेज, AI अध्ययन सहायक डेटा और कुकीज़ संबंधी पारदर्शिता।'
      : 'Detailed Privacy Policy for Bharat QuizVerse explaining browser storage, Bharat Mitra AI Study Helper handling, cookies, and user controls.';

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead title={title} description={desc} lang={lang} pathname={currentPath} />
      <Breadcrumbs
        lang={lang}
        items={[{ label: t(UI_COPY.footer.links.privacy, lang) }]}
        onNavigate={onNavigate}
      />

      <header className="rounded-2xl border border-slate-200 bg-[#FAFAF8] p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#D96B12]">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          <span>{lang === 'hi' ? 'अंतिम अद्यतन: दिसंबर 2026' : 'Last updated: December 2026'}</span>
        </div>
        <h1
          className="mt-2 text-3xl font-bold text-[#0F2347] sm:text-4xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {t(UI_COPY.footer.links.privacy, lang)}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">{desc}</p>
      </header>

      <div className="mt-8 max-w-prose space-y-6 text-base leading-[1.8] text-slate-700">
        {lang === 'hi' ? (
          <>
            <h2 className="text-xl font-bold text-[#0F2347]">1. बिना लॉगिन और न्यूनतम डेटा नीति</h2>
            <p>
              भारत क्विज़वर्स उपयोगकर्ताओं की निजता का सम्मान करता है। आप बिना किसी खाते, पासवर्ड या
              ईमेल पंजीकरण के सभी क्विज़ खेल सकते हैं और ज्ञान केंद्र व भारतीय संस्कृति अध्ययन केंद्र की
              संपूर्ण सामग्री पढ़ सकते हैं। हम व्यक्तिगत पहचान डेटा बेचते या साझा नहीं करते।
            </p>

            <h2 className="text-xl font-bold text-[#0F2347]">2. स्थानीय ब्राउज़र संग्रहण (localStorage)</h2>
            <p>
              आपके क्विज़ स्कोर, पूर्ण किए गए स्तर, दैनिक चैलेंज स्ट्रीक और संस्कृति अध्ययन प्रगति
              सीधे आपके अपने ब्राउज़र के <code>localStorage</code> (जैसे{' '}
              <code>bharat_quizverse_progress_v1</code> और <code>bharat_culture_studied_v1</code>)
              में सहेजे जाते हैं। यह जानकारी केवल आपके डिवाइस पर रहती है और आप इसे कभी भी{' '}
              <a
                href={buildPath('/profile', lang)}
                onClick={(e) => handleNav(e, buildPath('/profile', lang))}
                className="font-semibold text-[#D96B12] underline"
              >
                मेरी प्रगति पृष्ठ
              </a>{' '}
              से एक क्लिक में हटा सकते हैं।
            </p>

            <h2 className="text-xl font-bold text-[#0F2347]">3. भारत मित्र AI अध्ययन सहायक</h2>
            <p>
              भारत मित्र अध्ययन सहायक मुख्यतः ज्ञान केंद्र और संस्कृति डेटा पर आधारित स्थानीय उत्तर प्रणाली
              का उपयोग करता है। जब सर्वर पर Gemini API कुंजी सक्रिय होती है, तो आपके द्वारा पूछे गए
              अध्ययन प्रश्न केवल त्वरित शैक्षिक उत्तर तैयार करने हेतु भेजे जाते हैं और स्थायी चैट इतिहास
              के रूप में हमारे डेटाबेस में संग्रहीत नहीं किए जाते। कृपया चैट में कोई संवेदनशील व्यक्तिगत
              जानकारी साझा न करें।
            </p>

            <h2 className="text-xl font-bold text-[#0F2347]">4. विज्ञापन, कुकीज़ और तृतीय-पक्ष नीति</h2>
            <p>
              वेबसाइट पर भविष्य के Google AdSense या समकक्ष विज्ञापन एकीकरण के लिए रिस्पॉन्सिव स्थान
              निर्धारित किए गए हैं। जब तृतीय-पक्ष विज्ञापन सेवाएं सक्रिय होती हैं, तो वे प्रासंगिक
              विज्ञापन दिखाने के लिए मानक ब्राउज़र कुकीज़ का उपयोग कर सकती हैं। पाठक अपनी ब्राउज़र
              सेटिंग्स से कुकीज़ को प्रबंधित या निष्क्रिय कर सकते हैं।
            </p>
          </>
        ) : (
          <>
            <h2 className="text-xl font-bold text-[#0F2347]">1. Account-Free, Privacy-First Access</h2>
            <p>
              Bharat QuizVerse is designed so you can read every Knowledge Hub guide, complete every
              Indian Culture lesson, and play all interactive quizzes without creating an account,
              providing a phone number, or submitting personal credentials.
            </p>

            <h2 className="text-xl font-bold text-[#0F2347]">2. Local Browser Storage (localStorage)</h2>
            <p>
              Your quiz history, personal best scores, Daily Challenge streaks, and completed Indian
              Culture study modules are stored strictly inside your own browser’s{' '}
              <code>localStorage</code> (<code>bharat_quizverse_progress_v1</code> and{' '}
              <code>bharat_culture_studied_v1</code>). This data never leaves your device for user
              profiling and can be cleared anytime from your{' '}
              <a
                href={buildPath('/profile', lang)}
                onClick={(e) => handleNav(e, buildPath('/profile', lang))}
                className="font-semibold text-[#D96B12] underline"
              >
                My Progress page
              </a>
              .
            </p>

            <h2 className="text-xl font-bold text-[#0F2347]">3. Bharat Mitra AI Study Helper</h2>
            <p>
              When answering study questions, Bharat Mitra uses the site’s curated on-device knowledge
              base or, when an API key is configured on the server, forwards only the active study
              conversation to generate a bilingual educational response. Conversations are ephemeral
              in browser memory and are not stored in a user database. Please avoid entering private
              personal details in chat prompts.
            </p>

            <h2 className="text-xl font-bold text-[#0F2347]">4. Cookies & Future Advertising Notice</h2>
            <p>
              Bharat QuizVerse reserves designated responsive ad containers for future integrations
              such as Google AdSense. If third-party ad services are enabled, vendors may use cookies
              to serve non-intrusive ads based on visits. Readers can inspect, block, or delete
              browser cookies at any time via browser privacy settings.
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
      ? 'भारत क्विज़वर्स पर प्रकाशित शैक्षिक सामग्री, संदर्भ स्रोतों और सामान्य ज्ञान क्विज़ के लिए विस्तृत अस्वीकरण।'
      : 'Detailed editorial and educational disclaimer covering factual references, competitive exam guidance, and cultural materials on Bharat QuizVerse.';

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
            <h2 className="text-xl font-bold text-[#0F2347]">1. सामान्य शैक्षिक उद्देश्य</h2>
            <p>
              भारत क्विज़वर्स पर प्रकाशित सभी क्विज़, संस्कृति अध्ययन अध्याय, तालिकाएं और ज्ञान लेख केवल
              सामान्य शैक्षिक, स्व-अध्ययन और जानकारी बढ़ाने के उद्देश्य से प्रस्तुत किए जाते हैं।
            </p>

            <h2 className="text-xl font-bold text-[#0F2347]">2. आधिकारिक स्रोतों से सत्यापन</h2>
            <p>
              यद्यपि हमारी संपादकीय टीम भारतीय राज्यों व केंद्र शासित प्रदेशों की राजधानियों,
              ऐतिहासिक तिथियों, स्मारकों और सांस्कृतिक तथ्यों को पूर्णतः अद्यतन रखने का हर संभव प्रयास
              करती है, तथापि प्रशासनिक सीमाओं, नाम परिवर्तनों या वैधानिक आंकड़ों में समय-समय पर बदलाव
              संभव हैं। UPSC, SSC, राज्य PSC या शैक्षणिक परीक्षाओं के अभ्यर्थियों को सलाह दी जाती है
              कि वे आधिकारिक सरकारी राजपत्र, NCERT, भारतीय पुरातत्व सर्वेक्षण (ASI) और भारत सरकार के
              आधिकारिक पोर्टलों से अंतिम पुष्टि अवश्य करें।
            </p>

            <h2 className="text-xl font-bold text-[#0F2347]">3. सांस्कृतिक एवं पाक विविधता</h2>
            <p>
              भारत के त्योहार, लोक नृत्य और क्षेत्रीय व्यंजन अलग-अलग समुदायों व जिलों में अनेक स्थानीय
              रूपों में मनाए और पकाए जाते हैं। हमारे लेखों में प्रस्तुत विवरण प्रमुख प्रतिनिधि परंपराओं को
              दर्शाते हैं और किसी क्षेत्रीय भिन्नता को कमतर नहीं करते।
            </p>
          </>
        ) : (
          <>
            <h2 className="text-xl font-bold text-[#0F2347]">1. Educational Purpose Only</h2>
            <p>
              All quizzes, Knowledge Hub study guides, reference tables, Indian Culture lessons, and
              study assistant responses on Bharat QuizVerse are published strictly for general
              educational enrichment and interactive self-assessment.
            </p>

            <h2 className="text-xl font-bold text-[#0F2347]">2. Official Exam & Statutory Verification</h2>
            <p>
              While our editorial team carefully cross-checks state capitals, constitutional dates,
              UNESCO listings, and scientific milestones, administrative notifications and geographical
              designations can evolve over time. Readers preparing for formal competitive examinations
              (such as UPSC, SSC, or State PSCs) should verify statutory updates against official
              Government of India gazettes, NCERT textbooks, and ASI publications.
            </p>

            <h2 className="text-xl font-bold text-[#0F2347]">3. Regional & Cultural Variations</h2>
            <p>
              India’s festivals, folk art styles, and regional cuisines vary lovingly across districts
              and households. Our guides highlight widely documented representative traditions and are
              never intended to exclude local variations.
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
      ? 'भारत क्विज़वर्स वेबसाइट, क्विज़ प्रश्न बैंक और ज्ञान केंद्र सामग्री के उपयोग की शर्तें।'
      : 'Terms of Use governing access to Bharat QuizVerse quizzes, Indian Culture study modules, and Knowledge Hub articles.';

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead title={title} description={desc} lang={lang} pathname={currentPath} />
      <Breadcrumbs
        lang={lang}
        items={[{ label: t(UI_COPY.footer.links.terms, lang) }]}
        onNavigate={onNavigate}
      />

      <header className="rounded-2xl border border-slate-200 bg-[#FAFAF8] p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#D96B12]">
          <Scale className="h-4 w-4" aria-hidden="true" />
          <span>{lang === 'hi' ? 'प्रभावी तिथि: दिसंबर 2026' : 'Effective Date: December 2026'}</span>
        </div>
        <h1
          className="mt-2 text-3xl font-bold text-[#0F2347] sm:text-4xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {t(UI_COPY.footer.links.terms, lang)}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">{desc}</p>
      </header>

      <div className="mt-8 max-w-prose space-y-6 text-base leading-[1.8] text-slate-700">
        {lang === 'hi' ? (
          <>
            <h2 className="text-xl font-bold text-[#0F2347]">1. स्वीकृत शैक्षिक एवं कक्षा उपयोग</h2>
            <p>
              भारत क्विज़वर्स का उपयोग करके आप सहमत होते हैं कि आप वेबसाइट के क्विज़, संस्कृति अध्ययन
              अध्याय और ज्ञान केंद्र लेखों का उपयोग व्यक्तिगत अध्ययन, कक्षा शिक्षण, परिवार के साथ
              प्रश्नोत्तरी अभ्यास और गैर-व्यावसायिक ज्ञान साझा करने के लिए करेंगे।
            </p>

            <h2 className="text-xl font-bold text-[#0F2347]">2. बौद्धिक संपदा और सामग्री सुरक्षा</h2>
            <p>
              इस वेबसाइट की मूल द्विभाषी सामग्री, प्रश्न व्याख्याएं, संदर्भ तालिकाएं, 3D इंटरैक्टिव
              प्रस्तुति और लोगो डिज़ाइन भारत क्विज़वर्स की संपादकीय संपत्ति हैं। बिना पूर्व लिखित
              अनुमति के वेबसाइट की संपूर्ण सामग्री को स्वचालित स्क्रैपिंग (scraping) द्वारा कॉपी करना या
              व्यावसायिक रूप से पुनः प्रकाशित करना वर्जित है।
            </p>

            <h2 className="text-xl font-bold text-[#0F2347]">3. उत्तरदायित्व की सीमा और अद्यतन</h2>
            <p>
              भारत क्विज़वर्स यह सेवा "जैसी है" (as-is) आधार पर निःशुल्क शैक्षिक संसाधन के रूप में
              प्रदान करता है। हम समय-समय पर नए प्रश्न, स्तर और लेख जोड़ सकते हैं तथा इन शर्तों को
              अद्यतन कर सकते हैं।
            </p>
          </>
        ) : (
          <>
            <h2 className="text-xl font-bold text-[#0F2347]">1. Permitted Educational & Classroom Use</h2>
            <p>
              By accessing Bharat QuizVerse, you agree to use our interactive quizzes, Indian Culture
              study modules, and Knowledge Hub articles for personal learning, classroom instruction,
              non-commercial trivia sessions, and educational sharing.
            </p>

            <h2 className="text-xl font-bold text-[#0F2347]">2. Intellectual Property & Fair Sharing</h2>
            <p>
              Original bilingual articles, reference tables, curated quiz explanations, visual badges,
              and interactive components belong to Bharat QuizVerse. You may share links or score
              summaries freely, but bulk automated scraping or commercial republication without prior
              written consent is prohibited.
            </p>

            <h2 className="text-xl font-bold text-[#0F2347]">3. Service Availability & Updates</h2>
            <p>
              Bharat QuizVerse is provided on an "as-is" basis as a free public learning resource. We
              periodically expand our question banks, add new Knowledge Hub guides, and update these
              terms to reflect platform improvements.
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
            className="btn-3d-navy rounded-lg px-5 py-2.5 text-sm font-semibold text-white"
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
