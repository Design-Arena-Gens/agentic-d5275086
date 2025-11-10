"use client";

import { useEffect, useMemo, useState } from "react";

type Quote = {
  phrase: string;
  author: string;
  action: string;
};

type MicroHabit = {
  title: string;
  description: string;
};

const quotes: Quote[] = [
  {
    phrase: "هر سلام پلی است برای رسیدن به نقطه‌ای تازه.",
    author: "شمس تبریزی",
    action: "سه پیام محبت‌آمیز برای کسانی که دوستشان داری بفرست."
  },
  {
    phrase: "قدردان لحظه‌ای باش که در آنی؛ سلامی ساده می‌تواند نقطه عطف باشد.",
    author: "سیمین دانشور",
    action: "امروز قبل از شروع کار، سه چیز که حس خوبی می‌دهند یادداشت کن."
  },
  {
    phrase: "سلام یعنی به رسم انسانیت حضور دیگری را به رسمیت شناختن.",
    author: "سهراب سپهری",
    action: "با یک لبخند وارد اتاق شو و فضا را کمی روشن‌تر کن."
  },
  {
    phrase: "سلام کردن یعنی دور شدن از سنگینی دل، نزیکی به سبکی صبح.",
    author: "فروغ فرخزاد",
    action: "یک لیوان آب یا چای آماده کن و با فکر تازه‌ای برگرد."
  }
];

const microHabits: MicroHabit[] = [
  { title: "قدم آرام", description: "سه دقیقه درجا قدم بزن و به ریتم تنفس خود گوش بسپار." },
  { title: "مکث عمیق", description: "چهار بار دم و بازدم عمیق با شمارش آهسته داشته باش." },
  { title: "یاد مهربانی", description: "یکی از لطف‌هایی که دریافت کردی را به ذهن بیاور و قدردانی کن." },
  { title: "چشم‌انداز", description: "یک هدف کوچک برای امروز تعریف کن و آن را با کسی در میان بگذار." }
];

const focusAreas = [
  {
    label: "انرژی",
    ideas: [
      "یک پلی‌لیست سبک با ریتم ۹۰BPM بساز و برای شروع روز استفاده کن.",
      "پنجره را باز کن، نور و هوای تازه را به فضا دعوت کن."
    ]
  },
  {
    label: "ارتباط",
    ideas: ["به یکی از همکاران سلامی متفاوت بگو و از حالش بپرس.", "یک ایمیل یا پیام تشکر کوتاه بنویس."]
  },
  {
    label: "تمرکز",
    ideas: [
      "وظایف خود را به بازه‌های ۲۵ دقیقه‌ای تقسیم کن و بین آن‌ها استراحت کوتاه داشته باش.",
      "اعلان‌های غیرضروری را تا ظهر خاموش کن."
    ]
  }
];

const curatedLinks = [
  { title: "آهنگ صبحگاهی Lo-Fi", href: "https://www.youtube.com/watch?v=DWcJFNfaw9c" },
  { title: "تمرین تنفس ۴-۷-۸", href: "https://www.youtube.com/watch?v=YRPh_GaiL8s" },
  { title: "پادکست الهام‌بخش", href: "https://castbox.fm/episode/id207265774-id499984673?country=us" }
];

const getPartOfDay = (hours: number) => {
  if (hours < 12) return "صبح";
  if (hours < 17) return "ظهر";
  if (hours < 21) return "عصر";
  return "شب";
};

export default function GreetingExperience() {
  const [now, setNow] = useState(() => new Date());
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [focusIndex, setFocusIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000 * 30);
    return () => clearInterval(interval);
  }, []);

  const dateFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat("fa-IR", {
        weekday: "long",
        day: "numeric",
        month: "long"
      }),
    []
  );

  const timeFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat("fa-IR", {
        hour: "2-digit",
        minute: "2-digit"
      }),
    []
  );

  const partOfDay = getPartOfDay(now.getHours());
  const currentQuote = quotes[quoteIndex % quotes.length];
  const currentFocus = focusAreas[focusIndex % focusAreas.length];

  const handleNextQuote = () => {
    setQuoteIndex((prev) => (prev + 1) % quotes.length);
  };

  const handleNextFocus = () => {
    setFocusIndex((prev) => (prev + 1) % focusAreas.length);
  };

  return (
    <>
      <section className="grid" id="start" aria-labelledby="moment-title">
        <article className="card" aria-live="polite">
          <span className="pill">حال و هوای همین لحظه</span>
          <h2 className="card__title" id="moment-title">
            {partOfDay}‌ بخیر! امروز از همین سلام شروع می‌شود.
          </h2>
          <p className="card__content">
            {dateFormatter.format(now)} | ساعت {timeFormatter.format(now)}
          </p>
          <div className="mini-cards" role="list">
            <div className="mini-card" role="listitem">
              <span className="mini-card__label">حس پیشنهادی</span>
              <span>چند لحظه مکث کن و با یک نفس عمیق، ذهنت را تازه کن.</span>
            </div>
            <div className="mini-card" role="listitem">
              <span className="mini-card__label">اولین حرکت</span>
              <span>سه جمله مثبت برای خودت بنویس و کنار میز بچسبان.</span>
            </div>
          </div>
        </article>

        <article className="card" aria-labelledby="quote-title">
          <span className="pill">کلام الهام‌بخش</span>
          <h2 className="card__title" id="quote-title">
            {currentQuote.phrase}
          </h2>
          <p className="card__content">ـ {currentQuote.author}</p>
          <div className="actions">
            <button type="button" className="button" onClick={handleNextQuote}>
              یک الهام تازه
            </button>
            <span className="mini-card mini-card--action">{currentQuote.action}</span>
          </div>
        </article>

        <article className="card" id="ideas" aria-labelledby="focus-title">
          <span className="pill">تمرکز امروز</span>
          <h2 className="card__title" id="focus-title">
            محور: {currentFocus.label}
          </h2>
          <ul className="card__content">
            {currentFocus.ideas.map((idea) => (
              <li key={idea}>{idea}</li>
            ))}
          </ul>
          <button type="button" className="button secondary" onClick={handleNextFocus}>
            موضوع بعدی
          </button>
        </article>

        <article className="card" aria-labelledby="habits-title">
          <span className="pill">میکرو عادت‌ها</span>
          <h2 className="card__title" id="habits-title">
            چهار حرکت کوچک برای ساختن حال خوب
          </h2>
          <div className="card__content" role="list">
            {microHabits.map((habit) => (
              <div key={habit.title} className="mini-card" role="listitem">
                <span className="mini-card__label">{habit.title}</span>
                <span>{habit.description}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="card" aria-labelledby="links-title">
          <span className="pill">منابع منتخب</span>
          <h2 className="card__title" id="links-title">
            چند مسیر برای ادامه آرامش
          </h2>
          <div className="card__content" role="list">
            {curatedLinks.map((link) => (
              <a
                key={link.title}
                className="mini-card"
                role="listitem"
                href={link.href}
                target="_blank"
                rel="noreferrer"
              >
                <span className="mini-card__label">پیشنهاد</span>
                <span>{link.title}</span>
              </a>
            ))}
          </div>
        </article>
      </section>

      <hr className="divider" />

      <footer className="footer">
        <span>با عشق به زبان فارسی و فرهنگ سلام؛ امیدواریم لحظه‌ای آرام گرفته باشی.</span>
        <nav className="footer__links" aria-label="لینک‌های تکمیلی">
          <a href="#start">بازگشت به بالا</a>
          <a href="mailto:hello@example.com">ارتباط</a>
        </nav>
      </footer>
    </>
  );
}
