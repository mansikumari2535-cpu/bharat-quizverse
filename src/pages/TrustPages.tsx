import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Mail,
  Scale,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import {
  DIRECT_DEPENDENCY_LICENSES,
  LICENSE_BREAKDOWN,
  LICENSE_INVENTORY_STATS,
} from '../data/licensesMeta';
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
      ? 'हमारे बारे में | Bharat QuizVerse'
      : 'About Us | Bharat QuizVerse';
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
      <SeoHead
        title={title}
        description={desc}
        lang={lang}
        pathname={currentPath}
        keywords={
          lang === 'hi'
            ? 'भारत क्विज़वर्स के बारे में, भारतीय ज्ञान मंच, द्विभाषी क्विज़, UPSC SSC अध्ययन'
            : 'about Bharat QuizVerse, Indian knowledge platform, bilingual India quiz, educational quiz mission'
        }
        breadcrumbs={[{ name: t(UI_COPY.footer.links.about, lang), path: buildPath('/about', lang) }]}
        schema={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: title,
          description: desc,
          inLanguage: lang,
          url: `https://bharat-quizverse.vercel.app${buildPath('/about', lang)}`,
        }}
      />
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
      ? 'संपर्क करें | Bharat QuizVerse'
      : 'Contact Us | Bharat QuizVerse';
  const desc = t(UI_COPY.contact.subtitle, lang);
  const seoDesc =
    lang === 'hi'
      ? 'भारत क्विज़वर्स से क्विज़ सुझाव, तथ्य सुधार, हिंदी अनुवाद, कॉपीराइट प्रश्नों या नए भारतीय GK अध्ययन विषयों के लिए सीधे संपर्क करें।'
      : 'Contact Bharat QuizVerse for quiz feedback, factual corrections, Hindi translation notes, copyright queries, or new India GK topic ideas.';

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
      const selectedTopic = UI_COPY.contact.topics[lang][topicIndex] ?? 'General';
      const subject = encodeURIComponent(`[Bharat QuizVerse] ${selectedTopic} — ${name.trim()}`);
      const body = encodeURIComponent(
        `Name: ${name.trim()}\nEmail: ${email.trim()}\nTopic: ${selectedTopic}\n\n${message.trim()}`,
      );
      window.location.href = `mailto:mansikumari2535@gmail.com?subject=${subject}&body=${body}`;
      setSubmitted(true);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead
        title={title}
        description={seoDesc}
        lang={lang}
        pathname={currentPath}
        keywords={
          lang === 'hi'
            ? 'भारत क्विज़वर्स संपर्क, सुझाव, प्रश्नोत्तरी सहायता, संपादकीय ईमेल'
            : 'contact Bharat QuizVerse, quiz feedback, editorial desk, suggest India GK topics'
        }
        breadcrumbs={[{ name: t(UI_COPY.footer.links.contact, lang), path: buildPath('/contact', lang) }]}
        schema={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: title,
          description: seoDesc,
          inLanguage: lang,
          url: `https://bharat-quizverse.vercel.app${buildPath('/contact', lang)}`,
        }}
      />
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
              {lang === 'hi' ? (
                <>
                  यदि आपको किसी राज्य राजधानी, ऐतिहासिक तिथि, यूनेस्को विरासत या हिंदी अनुवाद में सुधार
                  का सुझाव देना हो, तो कृपया प्रश्न आईडी या लेख शीर्षक का उल्लेख करते हुए{' '}
                  <a
                    href="mailto:mansikumari2535@gmail.com"
                    className="font-semibold text-[#D96B12] underline"
                  >
                    mansikumari2535@gmail.com
                  </a>{' '}
                  पर ईमेल भेजें।
                </>
              ) : (
                <>
                  For factual clarifications, bilingual translation improvements, copyright
                  inquiries, or classroom topic requests, include the article title or quiz
                  question ID and write directly to{' '}
                  <a
                    href="mailto:mansikumari2535@gmail.com"
                    className="font-semibold text-[#D96B12] underline"
                  >
                    mansikumari2535@gmail.com
                  </a>
                  .
                </>
              )}
            </p>
            <p className="mt-2 text-xs text-slate-500">
              {lang === 'hi'
                ? 'हम सामान्यतः 2–3 कार्यदिवसों में उत्तर देने का प्रयास करते हैं।'
                : 'We typically respond within 2–3 business days.'}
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
      ? 'गोपनीयता नीति | Bharat QuizVerse'
      : 'Privacy Policy | Bharat QuizVerse';
  const desc =
    lang === 'hi'
      ? 'भारत क्विज़वर्स की विस्तृत गोपनीयता नीति: स्थानीय ब्राउज़र स्टोरेज, Bharat WebBot खोज, विज्ञापन कुकीज़ और उपयोगकर्ता डेटा नियंत्रण।'
      : 'Detailed Privacy Policy for Bharat QuizVerse explaining browser storage, Bharat WebBot web search handling, cookies, and user controls.';

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead
        title={title}
        description={desc}
        lang={lang}
        pathname={currentPath}
        keywords={
          lang === 'hi'
            ? 'गोपनीयता नीति, भारत क्विज़वर्स, कुकीज़ नीति, स्थानीय स्टोरेज'
            : 'Bharat QuizVerse privacy policy, localStorage privacy, cookies policy, Google AdSense notice'
        }
        breadcrumbs={[{ name: t(UI_COPY.footer.links.privacy, lang), path: buildPath('/privacy-policy', lang) }]}
      />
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

            <h2 className="text-xl font-bold text-[#0F2347]">3. Bharat WebBot (स्वतंत्र वेब खोज चैटबॉट)</h2>
            <p>
              जब आप Bharat WebBot का उपयोग करते हैं, तो यह स्वतंत्र चैटबॉट आपके प्रश्न का विश्लेषण
              करके हमारी साइट की मार्गदर्शिका, त्योहार कैलेंडर तथा Wikipedia व DuckDuckGo जैसे सार्वजनिक
              वेब स्रोतों से तुरंत उत्तर और सत्यापित लिंक लाता है। चैट वार्तालाप किसी उपयोगकर्ता डेटाबेस
              में संग्रहीत नहीं किए जाते। कृपया चैट में कोई संवेदनशील व्यक्तिगत जानकारी साझा न करें।
            </p>

            <h2 className="text-xl font-bold text-[#0F2347]">4. Google AdSense, विज्ञापन और कुकीज़ नीति</h2>
            <p>
              इस निःशुल्क शैक्षिक मंच को संचालित रखने के लिए भारत क्विज़वर्स <strong>Google AdSense</strong>{' '}
              जैसे तृतीय-पक्ष विज्ञापन साझेदारों का उपयोग कर सकता है। Google सहित तृतीय-पक्ष विक्रेता इस
              वेबसाइट या अन्य वेबसाइटों पर आपकी पिछली विज़िट के आधार पर विज्ञापन दिखाने के लिए{' '}
              <strong>कुकीज़ (cookies)</strong> का उपयोग करते हैं। Google द्वारा विज्ञापन कुकीज़ का
              उपयोग उसे और उसके साझेदारों को आपकी इंटरनेट विज़िट के आधार पर प्रासंगिक विज्ञापन दिखाने
              में सक्षम बनाता है।
            </p>
            <p>
              आप कभी भी{' '}
              <a
                href="https://myadcenter.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#D96B12] underline"
              >
                Google Ads Settings (My Ad Center)
              </a>{' '}
              या{' '}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#D96B12] underline"
              >
                www.aboutads.info
              </a>{' '}
              पर जाकर व्यक्तिगत विज्ञापन (personalized advertising) से ऑप्ट-आउट कर सकते हैं। हमारी
              अधिकृत विक्रेता सूची{' '}
              <a href="/ads.txt" className="font-semibold text-[#D96B12] underline">
                /ads.txt
              </a>{' '}
              पर सार्वजनिक रूप से उपलब्ध है।
            </p>

            <h2 className="text-xl font-bold text-[#0F2347]">5. बच्चों की निजता एवं नीति अद्यतन</h2>
            <p>
              भारत क्विज़वर्स जानबूझकर 13 वर्ष से कम आयु के बच्चों से कोई व्यक्तिगत पहचान डेटा एकत्र
              नहीं करता। यदि आपको गोपनीयता से संबंधित कोई प्रश्न या अनुरोध है, तो कृपया{' '}
              <a
                href="mailto:mansikumari2535@gmail.com"
                className="font-semibold text-[#D96B12] underline"
              >
                mansikumari2535@gmail.com
              </a>{' '}
              पर संपर्क करें। हम इस नीति को समय-समय पर अद्यतन कर सकते हैं।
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
              Your quiz history, personal best scores, Daily Challenge streaks, check-in rewards, and
              completed Indian Culture study modules are stored strictly inside your own browser’s{' '}
              <code>localStorage</code> (including <code>bharat_quizverse_progress_v1</code>,{' '}
              <code>bharat_quizverse_check_in_v1</code>, and{' '}
              <code>bharat_culture_studied_v1</code>). This progress data can be cleared anytime from
              your{' '}
              <a
                href={buildPath('/profile', lang)}
                onClick={(e) => handleNav(e, buildPath('/profile', lang))}
                className="font-semibold text-[#D96B12] underline"
              >
                My Progress page
              </a>
              .
            </p>

            <h2 className="text-xl font-bold text-[#0F2347]">3. Bharat WebBot &amp; External Lookups</h2>
            <p>
              When you ask a question in Bharat WebBot, our assistant searches Bharat QuizVerse
              guides, our festival calendar, and public reference endpoints (such as Wikipedia,
              Wikidata, Open-Meteo, Frankfurter, and Free Dictionary API) statelessly without
              storing conversation history in a user database. Conversations remain in your active
              browser session. Please avoid entering private personal details in chat prompts.
            </p>

            <h2 className="text-xl font-bold text-[#0F2347]">4. Google AdSense, Advertising &amp; Cookies</h2>
            <p>
              To keep Bharat QuizVerse free and accessible to learners, we use or may display ads
              served by <strong>Google AdSense</strong> and approved third-party advertising
              vendors. Third-party vendors, including Google, use <strong>cookies</strong> to serve
              ads based on a user’s prior visits to this website or other websites. Google’s use of
              advertising cookies enables it and its partners to serve ads to users based on their
              visit to Bharat QuizVerse and/or other sites on the Internet.
            </p>
            <p>
              You may opt out of personalized advertising at any time by visiting{' '}
              <a
                href="https://myadcenter.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#D96B12] underline"
              >
                Google Ads Settings (My Ad Center)
              </a>
              , reviewing{' '}
              <a
                href="https://policies.google.com/technologies/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#D96B12] underline"
              >
                Google Advertising Technologies
              </a>
              , or opting out of third-party vendor cookies via{' '}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#D96B12] underline"
              >
                www.aboutads.info
              </a>
              . Our authorized sellers file is published publicly at{' '}
              <a href="/ads.txt" className="font-semibold text-[#D96B12] underline">
                /ads.txt
              </a>
              .
            </p>

            <h2 className="text-xl font-bold text-[#0F2347]">5. Children’s Privacy &amp; Contact</h2>
            <p>
              Bharat QuizVerse does not knowingly collect personally identifiable information from
              children under 13. If you have questions about this Privacy Policy, cookie choices, or
              content on this site, please contact us at{' '}
              <a
                href="mailto:mansikumari2535@gmail.com"
                className="font-semibold text-[#D96B12] underline"
              >
                mansikumari2535@gmail.com
              </a>
              . We may update this policy as our platform evolves.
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
      ? 'अस्वीकरण | Bharat QuizVerse'
      : 'Disclaimer | Bharat QuizVerse';
  const desc =
    lang === 'hi'
      ? 'भारत क्विज़वर्स पर प्रकाशित शैक्षिक सामग्री, आधिकारिक संदर्भ स्रोतों, सांस्कृतिक विविधता और सामान्य ज्ञान क्विज़ हेतु अस्वीकरण।'
      : 'Detailed editorial and educational disclaimer covering factual references, competitive exam guidance, and cultural materials on Bharat QuizVerse.';

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead
        title={title}
        description={desc}
        lang={lang}
        pathname={currentPath}
        keywords={
          lang === 'hi'
            ? 'अस्वीकरण, भारत क्विज़वर्स, शैक्षिक संदर्भ, परीक्षा तैयारी सूचना'
            : 'Bharat QuizVerse disclaimer, educational disclaimer, India GK reference sources'
        }
        breadcrumbs={[{ name: t(UI_COPY.footer.links.disclaimer, lang), path: buildPath('/disclaimer', lang) }]}
      />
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

            <h2 className="text-xl font-bold text-[#0F2347]">4. बाहरी लिंक एवं विज्ञापन</h2>
            <p>
              वेबसाइट पर संदर्भ हेतु बाहरी शैक्षिक वेबसाइटों के लिंक (जैसे Wikipedia) और Google AdSense
              द्वारा प्रस्तुत विज्ञापन दिखाई दे सकते हैं। हम किसी भी बाहरी तृतीय-पक्ष वेबसाइट की सामग्री
              या नीतियों को नियंत्रित नहीं करते।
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

            <h2 className="text-xl font-bold text-[#0F2347]">2. Official Exam &amp; Statutory Verification</h2>
            <p>
              While our editorial team carefully cross-checks state capitals, constitutional dates,
              UNESCO listings, and scientific milestones, administrative notifications and geographical
              designations can evolve over time. Readers preparing for formal competitive examinations
              (such as UPSC, SSC, or State PSCs) should verify statutory updates against official
              Government of India gazettes, NCERT textbooks, and ASI publications.
            </p>

            <h2 className="text-xl font-bold text-[#0F2347]">3. Regional &amp; Cultural Variations</h2>
            <p>
              India’s festivals, folk art styles, and regional cuisines vary lovingly across districts
              and households. Our guides highlight widely documented representative traditions and are
              never intended to exclude local variations.
            </p>

            <h2 className="text-xl font-bold text-[#0F2347]">4. External Links &amp; Advertising</h2>
            <p>
              Bharat QuizVerse may include reference links to third-party educational websites (such
              as Wikipedia and Wikidata) and display advertisements served through Google AdSense. We
              do not control or endorse the independent content or privacy practices of external
              websites.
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
      ? 'उपयोग की शर्तें | Bharat QuizVerse'
      : 'Terms of Use | Bharat QuizVerse';
  const desc =
    lang === 'hi'
      ? 'भारत क्विज़वर्स की उपयोग शर्तें जानें—निःशुल्क शैक्षिक व कक्षा उपयोग, बौद्धिक संपदा सुरक्षा, सामग्री अद्यतन और प्लेटफ़ॉर्म नीतियां।'
      : 'Terms of Use governing access to Bharat QuizVerse quizzes, Indian Culture study modules, Knowledge Hub guides, and fair classroom use.';

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead
        title={title}
        description={desc}
        lang={lang}
        pathname={currentPath}
        keywords={
          lang === 'hi'
            ? 'उपयोग की शर्तें, भारत क्विज़वर्स, शैक्षिक उपयोग नीति'
            : 'Bharat QuizVerse terms of use, educational quiz terms, fair classroom use'
        }
        breadcrumbs={[{ name: t(UI_COPY.footer.links.terms, lang), path: buildPath('/terms', lang) }]}
      />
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

export function LicensesPage({ lang, currentPath, onNavigate }: PageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | 'runtime' | 'dev'>('all');

  const title =
    lang === 'hi'
      ? 'ओपन सोर्स लाइसेंस और श्रेय | Bharat QuizVerse'
      : 'Open Source Licenses & Attributions | Bharat QuizVerse';
  const desc =
    lang === 'hi'
      ? 'भारत क्विज़वर्स का MIT लाइसेंस, Google Fonts OFL-1.1 सूचनाएं, Wikipedia व Wikidata श्रेय और सभी 388 ओपन सोर्स पैकेज लाइसेंस देखें।'
      : 'View Bharat QuizVerse MIT source license, Google Fonts OFL-1.1 notices, public reference attributions, and all 388 npm package licenses.';

  const filteredPackages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DIRECT_DEPENDENCY_LICENSES.filter((pkg) => {
      if (roleFilter !== 'all' && pkg.role !== roleFilter) return false;
      if (!q) return true;
      return (
        pkg.name.toLowerCase().includes(q) ||
        pkg.license.toLowerCase().includes(q) ||
        pkg.copyright.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, roleFilter]);

  return (
    <article className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead
        title={title}
        description={desc}
        lang={lang}
        pathname={currentPath}
        keywords={
          lang === 'hi'
            ? 'ओपन सोर्स लाइसेंस, MIT लाइसेंस, भारत क्विज़वर्स, तृतीय-पक्ष सूचनाएं, SIL OFL'
            : 'Bharat QuizVerse licenses, open source attributions, MIT license, third-party licenses, SIL OFL'
        }
        breadcrumbs={[{ name: t(UI_COPY.footer.links.licenses, lang), path: buildPath('/licenses', lang) }]}
      />
      <Breadcrumbs
        lang={lang}
        items={[{ label: t(UI_COPY.footer.links.licenses, lang) }]}
        onNavigate={onNavigate}
      />

      <header className="rounded-2xl border border-amber-200/80 bg-gradient-to-r from-[#FFF7ED] via-white to-[#EEF2FF] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#D96B12]">
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>
                {lang === 'hi'
                  ? `अद्यतन: दिसंबर 2026 · ${LICENSE_INVENTORY_STATS.totalInstalledPackages} पैकेज शामिल`
                  : `Updated: December 2026 · ${LICENSE_INVENTORY_STATS.totalInstalledPackages} packages inventoried`}
              </span>
            </div>
            <h1
              className="mt-2 text-3xl font-bold text-[#0F2347] sm:text-4xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {t(UI_COPY.footer.links.licenses, lang)}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">{desc}</p>
          </div>
          <a
            href="/THIRD-PARTY-LICENSES.txt"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-3d-navy inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>
              {lang === 'hi'
                ? 'पूर्ण लाइसेंस फ़ाइल (.txt)'
                : 'Download Complete Notices (.txt)'}
            </span>
          </a>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-200/90 bg-white/90 px-4 py-3">
            <dt className="text-xs font-medium text-slate-500">
              {lang === 'hi' ? 'प्रत्यक्ष निर्भरताएं' : 'Direct Packages'}
            </dt>
            <dd className="mt-0.5 text-xl font-bold text-[#0F2347]">
              {LICENSE_INVENTORY_STATS.directDependencyCount}
            </dd>
          </div>
          <div className="rounded-xl border border-slate-200/90 bg-white/90 px-4 py-3">
            <dt className="text-xs font-medium text-slate-500">
              {lang === 'hi' ? 'कुल इंस्टॉल पैकेज' : 'Total Installed'}
            </dt>
            <dd className="mt-0.5 text-xl font-bold text-[#0F2347]">
              {LICENSE_INVENTORY_STATS.totalInstalledPackages}
            </dd>
          </div>
          <div className="rounded-xl border border-slate-200/90 bg-white/90 px-4 py-3">
            <dt className="text-xs font-medium text-slate-500">
              {lang === 'hi' ? 'मूल लाइसेंस फ़ाइलें' : 'Verbatim Files'}
            </dt>
            <dd className="mt-0.5 text-xl font-bold text-[#0F2347]">
              {LICENSE_INVENTORY_STATS.totalBundledNoticeFiles}
            </dd>
          </div>
          <div className="rounded-xl border border-slate-200/90 bg-white/90 px-4 py-3">
            <dt className="text-xs font-medium text-slate-500">
              {lang === 'hi' ? 'परियोजना लाइसेंस' : 'Project Code'}
            </dt>
            <dd className="mt-0.5 text-xl font-bold text-[#D96B12]">MIT</dd>
          </div>
        </dl>
      </header>

      <div className="mt-8 space-y-8">
        {/* 1. Project License & Attributions */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-[#0F2347]">
              {lang === 'hi'
                ? '1. एप्लिकेशन स्रोत कोड (MIT License)'
                : '1. Application Source Code (MIT License)'}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {lang === 'hi'
                ? 'भारत क्विज़वर्स का मूल एप्लिकेशन स्रोत कोड MIT लाइसेंस के अंतर्गत उपलब्ध है (/LICENSE)।'
                : 'Original application source code for Bharat QuizVerse is released under the MIT License (see repository root /LICENSE).'}
            </p>
            <pre className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-[#FAFAF8] p-4 text-xs leading-relaxed text-slate-700">
{`MIT License

Copyright (c) 2026 Bharat QuizVerse

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.`}
            </pre>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-[#0F2347]">
              {lang === 'hi'
                ? '2. फ़ॉन्ट, आइकन और सार्वजनिक डेटा स्रोत'
                : '2. Typography, Icons & Public References'}
            </h2>
            <ul className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700">
              <li className="rounded-xl border border-slate-100 bg-[#FAFAF8] p-3.5">
                <strong className="text-[#0F2347]">Google Fonts (SIL OFL 1.1):</strong>{' '}
                {lang === 'hi'
                  ? 'Fraunces, Plus Jakarta Sans और Noto Sans Devanagari फ़ॉन्ट SIL Open Font License 1.1 के अंतर्गत उपयोग किए जाते हैं।'
                  : 'Fraunces, Plus Jakarta Sans, and Noto Sans Devanagari typefaces are licensed under the SIL Open Font License 1.1.'}
              </li>
              <li className="rounded-xl border border-slate-100 bg-[#FAFAF8] p-3.5">
                <strong className="text-[#0F2347]">Lucide &amp; Feather Icons (ISC / MIT):</strong>{' '}
                {lang === 'hi'
                  ? 'इंटरफ़ेस आइकन lucide-react (ISC लाइसेंस, Feather MIT भागों सहित) द्वारा प्रदान किए गए हैं।'
                  : 'UI icons are provided via lucide-react under the ISC License (incorporating Feather icons under MIT).'}
              </li>
              <li className="rounded-xl border border-slate-100 bg-[#FAFAF8] p-3.5">
                <strong className="text-[#0F2347]">
                  {lang === 'hi' ? 'सार्वजनिक संदर्भ एपीआई:' : 'Public Knowledge Endpoints:'}
                </strong>{' '}
                Wikipedia &amp; Wikimedia Commons (CC BY-SA 4.0), Wikidata (CC0 1.0), Open-Meteo
                (CC BY 4.0), Frankfurter API, Free Dictionary API, और NCERT/ASI/UNESCO अभिलेख।
              </li>
            </ul>
          </div>
        </section>

        {/* 2. SPDX Breakdown */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-[#0F2347]">
                {lang === 'hi'
                  ? '3. सभी 388 इंस्टॉल पैकेज का लाइसेंस विवरण'
                  : '3. SPDX Breakdown Across All 388 Installed Packages'}
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {lang === 'hi'
                  ? 'प्रत्येक पैकेज की मूल LICENSE/NOTICE/COPYING फ़ाइलें डाउनलोड योग्य .txt संग्रह में सम्मिलित हैं।'
                  : 'Every verbatim LICENSE, NOTICE, COPYING, and PATENTS file from node_modules is archived in /THIRD-PARTY-LICENSES.txt.'}
              </p>
            </div>
            <a
              href="/THIRD-PARTY-LICENSES.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D96B12] hover:underline"
            >
              <span>{lang === 'hi' ? 'कच्ची पाठ फ़ाइल खोलें' : 'Open Raw Archive'}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {LICENSE_BREAKDOWN.map((item) => (
              <div
                key={item.license}
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-[#FAFAF8] px-3 py-1.5 text-xs"
              >
                <span className="font-mono font-semibold text-[#0F2347]">{item.license}</span>
                <span className="font-semibold text-[#D96B12]">{item.count}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Searchable Direct Dependencies Table */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#0F2347]">
                {lang === 'hi'
                  ? '4. प्रत्यक्ष और बिल्ड निर्भरताएं (package.json)'
                  : '4. Direct & Build Dependencies (package.json)'}
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {lang === 'hi'
                  ? `${filteredPackages.length} में से ${LICENSE_INVENTORY_STATS.directDependencyCount} पैकेज प्रदर्शित`
                  : `Showing ${filteredPackages.length} of ${LICENSE_INVENTORY_STATS.directDependencyCount} direct packages`}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={lang === 'hi' ? 'पैकेज या लाइसेंस खोजें...' : 'Filter package or license...'}
                  aria-label={lang === 'hi' ? 'पैकेज खोजें' : 'Search packages'}
                  className="rounded-lg border border-slate-300 bg-white py-1.5 pr-3 pl-9 text-xs text-[#0F2347] focus:border-[#D96B12] focus:outline-none"
                />
              </div>
              <div className="inline-flex rounded-lg border border-slate-200 bg-[#FAFAF8] p-0.5 text-xs">
                {(['all', 'runtime', 'dev'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setRoleFilter(tab)}
                    className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
                      roleFilter === tab
                        ? 'bg-[#0F2347] text-white'
                        : 'text-slate-600 hover:text-[#0F2347]'
                    }`}
                  >
                    {tab === 'all'
                      ? lang === 'hi'
                        ? 'सभी'
                        : 'All'
                      : tab === 'runtime'
                        ? lang === 'hi'
                          ? 'रनटाइम'
                          : 'Runtime'
                        : lang === 'hi'
                          ? 'बिल्ड'
                          : 'Dev'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-[#FAFAF8] text-xs font-semibold text-slate-600">
                  <th className="px-3 py-2.5">{lang === 'hi' ? 'पैकेज' : 'Package'}</th>
                  <th className="px-3 py-2.5">{lang === 'hi' ? 'संस्करण' : 'Version'}</th>
                  <th className="px-3 py-2.5">{lang === 'hi' ? 'लाइसेंस' : 'License'}</th>
                  <th className="px-3 py-2.5">{lang === 'hi' ? 'कॉपीराइट सूचना' : 'Copyright Notice'}</th>
                  <th className="px-3 py-2.5 text-right">{lang === 'hi' ? 'स्रोत' : 'Source'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredPackages.map((pkg) => (
                  <tr key={pkg.name} className="hover:bg-amber-50/30">
                    <td className="px-3 py-2.5 font-mono text-xs font-semibold text-[#0F2347]">
                      {pkg.name}
                      <span className="ml-2 text-[10px] font-normal uppercase text-slate-400">
                        {pkg.role}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 font-mono text-xs text-slate-600">{pkg.version}</td>
                    <td className="px-3 py-2.5">
                      <span className="inline-block rounded border border-amber-200 bg-amber-50 px-2 py-0.5 font-mono text-xs font-semibold text-[#B45309]">
                        {pkg.license}
                      </span>
                    </td>
                    <td className="max-w-xs px-3 py-2.5 text-xs text-slate-600">
                      {pkg.copyright}
                    </td>
                    <td className="px-3 py-2.5 text-right">
                      {pkg.repository ? (
                        <a
                          href={pkg.repository}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2347] hover:text-[#D96B12] hover:underline"
                        >
                          <span>Repo</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </article>
  );
}

export function NotFoundPage({ lang, currentPath, onNavigate }: PageProps) {
  const title =
    lang === 'hi'
      ? 'पृष्ठ नहीं मिला | Bharat QuizVerse'
      : 'Page Not Found | Bharat QuizVerse';
  const desc =
    lang === 'hi'
      ? 'आप जिस पृष्ठ की तलाश कर रहे हैं वह उपलब्ध नहीं है।'
      : 'The requested page could not be found on Bharat QuizVerse.';

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <SeoHead
        title={title}
        description={desc}
        lang={lang}
        pathname={currentPath}
        robots="noindex, follow"
      />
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
