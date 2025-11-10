import GreetingExperience from "@/components/GreetingExperience";

export default function Home() {
  return (
    <main className="page">
      <section className="hero">
        <span className="hero__badge">یک سلام گرم از قلب تهران دیجیتال</span>
        <h1 className="hero__title">سلام! خوش آمدید به لحظه‌ای برای نفس کشیدن و الهام گرفتن.</h1>
        <p className="hero__description">
          اینجا فضایی مینیمال و فارسی است برای آنکه چند لحظه مکث کنیم، حال‌وهوای خودمان را بسنجیم و با چند ایده
          ساده، روزی متفاوت بسازیم. سعی کرده‌ایم تجربه‌ای تعاملی خلق کنیم که هم دلنشین باشد و هم کاربردی.
        </p>
        <div className="hero__cta">
          <a className="button" href="#start">
            شروع تجربه
          </a>
          <a className="button secondary" href="#ideas">
            ایده‌های الهام‌بخش
          </a>
        </div>
        <div className="floating-orb" aria-hidden />
      </section>

      <GreetingExperience />
    </main>
  );
}
