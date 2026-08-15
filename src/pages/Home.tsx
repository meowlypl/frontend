import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Heart, MapPin, Moon, PawPrint, Sun } from 'lucide-react';
import ReportInfoDialog from '../components/landing/ReportInfoDialog';
import { privacyPolicyDisabled } from '../config/features';

function getInitialTheme() {
  return (
    localStorage.theme === 'dark' ||
    (!('theme' in localStorage) &&
      window.matchMedia('(prefers-color-scheme: dark)').matches)
  );
}

export default function Home() {
  const [dark, setDark] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.theme = dark ? 'dark' : 'light';
  }, [dark]);

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(
      '.meowly-landing .meowly-landing-logo, .meowly-landing h1, .meowly-landing h2, .meowly-landing p',
    );
    const revealAll = () => {
      targets.forEach((target) =>
        target.classList.add('meowly-landing-revealed'),
      );
    };

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      revealAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add('meowly-landing-revealed');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    );

    targets.forEach((target) => observer.observe(target));

    return () => observer.disconnect();
  }, []);

  return (
    <div className='meowly-landing min-h-screen overflow-x-hidden bg-light-base text-light-text selection:bg-light-border selection:text-white dark:bg-base dark:text-text dark:selection:bg-border'>
      <style>{`
        @keyframes meowly-landing-fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .meowly-landing-logo,
        .meowly-landing h1,
        .meowly-landing h2 {
          opacity: 0;
        }

        .meowly-landing-logo.meowly-landing-revealed,
        .meowly-landing h1.meowly-landing-revealed,
        .meowly-landing h2.meowly-landing-revealed {
          animation: meowly-landing-fade-in 600ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .meowly-landing h1 {
          animation-duration: 700ms;
          animation-delay: 80ms;
        }

        .meowly-landing h2 {
          animation-delay: 40ms;
        }

        @media (prefers-reduced-motion: reduce) {
          .meowly-landing-logo,
          .meowly-landing h1,
          .meowly-landing h2 {
            animation: none;
            opacity: 1;
          }
        }
      `}</style>
      <header className='sticky top-0 z-50 bg-meowly-cream/90 backdrop-blur'>
        <nav
          aria-label='Główna nawigacja'
          className='mx-auto flex h-20 max-w-6xl items-center gap-6 px-5 sm:px-7 lg:px-10'
        >
          <a
            href='#start'
            aria-label='Meowly — strona główna'
            className='shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-border dark:focus-visible:outline-border'
          >
            <img
              src='/logo-marketing.png'
              alt='Meowly'
              className='meowly-landing-logo h-8 w-auto object-contain sm:h-9'
            />
          </a>

          <div className='ml-auto hidden items-center gap-8 lg:flex'>
            <a
              href='#o-nas'
              className='text-sm font-bold uppercase tracking-wide transition transition-transform duration-150 ease-in-out hover:-translate-y-1 hover:bg-meowly-brown/90 md:text-sm'
            >
              O nas
            </a>
            <a
              href='#jak-to-dziala'
              className='text-sm font-bold uppercase tracking-wide transition transition-transform duration-150 ease-in-out hover:-translate-y-1 hover:bg-meowly-brown/90 md:text-sm'
            >
              Jak to działa
            </a>
            <a
              href='#koty'
              className='text-sm font-bold uppercase tracking-wide transition transition-transform duration-150 ease-in-out hover:-translate-y-1 hover:bg-meowly-brown/90 md:text-sm'
            >
              Koty do adopcji
            </a>
          </div>

          <div className='ml-auto flex items-center gap-2 lg:ml-8 lg:gap-3'>
            <button
              type='button'
              onClick={() => setDark((value) => !value)}
              aria-label={dark ? 'Włącz jasny motyw' : 'Włącz ciemny motyw'}
              aria-pressed={dark}
              className="btn grid size-9 place-items-center rounded-full border-2 border-meowly-brown text-light-subtext hover:bg-light-overlay hover:text-light-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-border dark:text-subtext dark:hover:bg-overlay dark:hover:text-text dark:focus-visible:outline-border"
            >
              {dark ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
            </button>
            <Link
              to="/login"
              className='hidden rounded-full border-2 border-meowly-brown px-5 py-2 text-xs font-bold uppercase tracking-wide transition-transform duration-150 ease-in-out hover:-translate-y-1 hover:bg-light-overlay hover:text-light-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-border sm:flex dark:text-subtext dark:hover:bg-overlay dark:hover:text-text dark:focus-visible:outline-border'
            >
              Zaloguj się
            </Link>
            <Link
              to="/register"
              className='rounded-full bg-meowly-brown px-5 py-2 text-xs font-bold uppercase tracking-wide text-meowly-cream dark:text-meowly-cream transition-transform duration-150 ease-in-out hover:-translate-y-1 hover:bg-meowly-brown/90 md:text-sm'
            >
              Załóż konto
            </Link>
          </div>
        </nav>
      </header>

      <main id='start'>
        <section className="px-5 pb-12 pt-6 sm:px-7 md:pb-20 md:pt-12 lg:px-10">
          <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
            <div className="order-2 md:order-1">
              <h1 className="meowly-landing-revealed text-4xl font-extrabold leading-[1.05] md:text-5xl lg:text-6xl">
                Zmieniaj świat kotów,{" "}
                <span className="text-meowly-orange">krok po kroku !</span>
              </h1>
              <h2 className="mt-6 max-w-lg text-base font-medium uppercase leading-relaxed text-meowly-brown/90 md:text-lg dark:text-white">
                Meowly to gra terenowa, która łączy ludzi i pomaga kotom.
                Wykonuj misje, zdobywaj punkty i realnie wspieraj zwierzęta w
                potrzebie.
              </h2>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/register"
                  className="rounded-full bg-meowly-brown px-7 py-3 text-sm font-black uppercase tracking-wide text-meowly-cream dark:text-white transition-transform duration-150 ease-in-out hover:-translate-y-1 active:translate-y-0 md:px-9 md:text-base shadow-[inset_0_6px_0_rgba(255,255,255,0.06)] shadow-[0_6px_0_rgba(90,48,16,0.18)] border-2 border-meowly-brown/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-border"
                >
                  Dołącz do gry
                </Link>
                <a
                  href="#jak-to-dziala"
                  className="rounded-full bg-meowly-orange px-7 py-3 bg-[#c15a15] text-sm font-bold uppercase tracking-wide text-white transition-transform duration-150 ease-in-out hover:-translate-y-1 active:translate-y-0 md:px-9 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-border shadow-[0_6px_0_rgba(160,80,20,0.15)]"
                >
                  Dowiedz się więcej
                </a>
              </div>
            </div>

            <div className="order-1 flex justify-center md:order-2">
              <div
                className="h-72 w-72 rounded-[2.5rem] bg-gray-300 dark:bg-gray-700 shadow-xl md:h-96 md:w-96"
                aria-hidden="true"
              />
            </div>
          </div>
        </section>

        <section id="o-nas" className="px-5 py-6 sm:px-7 lg:px-10">
          <div className="mx-auto max-w-6xl rounded-[2.5rem] bg-card p-8 shadow-xl md:p-12">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {features.map(({ title, Icon }) => (
                <article key={title} className="flex flex-col items-center text-center">
                  <div className="mb-5 grid size-24 place-items-center rounded-full border-4 border-meowly-orange text-meowly-orange dark:text-meowly-orange md:size-28">
                    <Icon size={34} strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <h2 className="max-w-[14rem] text-sm font-bold uppercase leading-snug text-meowly-orange dark:text-meowly-orange">
                    {title}
                  </h2>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="jak-to-dziala" className="px-5 py-14 sm:px-7 md:py-24 lg:px-10">
          <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
            <div>
              <h2 className="meowly-reveal text-3xl font-extrabold md:text-4xl lg:text-5xl text-meowly-brown/90 dark:text-meowly-orange">
                Jak działa mapa?
              </h2>
              <p className="mt-6 text-sm font-medium uppercase leading-relaxed text-meowly-brown/90 md:text-base dark:text-white">
                Mapa Meowly pokazuje misje, fundacje, schroniska i weterynarzy
                znajdujących się w pobliżu użytkownika. Każdy punkt zawiera
                najważniejsze informacje oraz wskazówki dojazdu.
              </p>
              <p className="mt-4 text-sm font-medium uppercase leading-relaxed text-meowly-brown/90 md:text-base dark:text-white">
                Dzięki mapie można szybko znaleźć miejsce, w którym potrzebna
                jest pomoc, zgłosić kota wymagającego wsparcia oraz wykonywać
                misje, zdobywając punkty i kolejne poziomy.
              </p>
            </div>

            <div className="flex justify-center">
              <div className="w-full max-w-md overflow-hidden rounded-[2rem] bg-card p-4 shadow-xl dark:bg-gray-700">
                <div className="flex gap-2 px-2 pb-4">
                  <span className="size-3 rounded-full bg-red-400" />
                  <span className="size-3 rounded-full bg-yellow-400" />
                  <span className="size-3 rounded-full bg-green-400" />
                </div>
                <div className="flex h-64 items-center justify-center rounded-3xl bg-meowly-sand text-sm font-semibold text-meowly-brown/70 dark:text-meowly-cream/80 md:h-80">
                  [Mapa]
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="koty"
          className="relative overflow-hidden px-5 py-14 sm:px-7 md:py-24 lg:px-10 border-t border-light-border/30 px-5 py-24 "
        >
          <div className="relative z-10 mx-auto max-w-6xl">
            <h2 className="meowly-reveal text-3xl font-extrabold md:text-4xl lg:text-5xl text-meowly-brown/90 dark:text-meowly-cream">
              Przejrzyj najczęściej <br className="hidden md:block" />
              wyszukiwane koty do {" "}
              <span className="text-meowly-orange">adopcji:</span>
            </h2>

            <div className="mt-10 grid gap-6 md:max-w-lg">
              {cats.map((cat) => (
                <article
                  key={cat.name}
                  className="flex items-center gap-5 rounded-full bg-card p-3 shadow-lg dark:bg-[#1f1f1f]"
                >
                  <div className="grid size-20 flex-shrink-0 place-items-center rounded-full bg-meowly-sand text-[10px] font-semibold uppercase text-meowly-brown/70 dark:bg-[#3a3a3a] dark:text-meowly-cream/85">
                    [Zdjęcie kota]
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-meowly-orange dark:text-meowly-orange md:text-2xl">
                      {cat.name}
                    </h3>
                    <p className="text-sm font-semibold uppercase text-meowly-brown/90 dark:text-meowly-cream/85">
                      {cat.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -right-16 z-0 grid size-64 place-items-center rounded-full bg-meowly-brown text-meowly-cream/70 md:size-80 lg:-bottom-24 lg:-right-24 lg:size-96"
          >
            <PawPrint size={96} strokeWidth={1.5} />
          </div>
        </section>

        <section className='border-t border-light-border/30 px-5 py-24 text-center sm:px-7 sm:py-32 dark:border-border/30'>
          <PawPrint
            className='mx-auto text-[#c15a15]'
            size={32}
            strokeWidth={1.8}
            aria-hidden='true'
          />
          <h2 className='mx-auto mt-7 max-w-3xl text-4xl font-black leading-[1.03] tracking-[-0.045em] sm:text-6xl'>
            Możesz zrobić więcej.
          </h2>
          <p className='mx-auto mt-5 max-w-xl text-lg leading-8 text-light-subtext dark:text-subtext'>
            Załóż konto i pomóż kotom w swojej okolicy.
          </p>
          <Link
            to='/register'
            className='btn mt-9 inline-flex h-14 items-center justify-center rounded-2xl bg-[#c15a15] px-7 font-black text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-border dark:focus-visible:outline-border'
          >
            Załóż konto
          </Link>
        </section>
      </main>

      <footer className='border-t border-light-border/30 dark:border-border/30'>
        <div className='mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 text-sm text-light-subtext sm:flex-row sm:items-center sm:justify-between sm:px-7 lg:px-10 dark:text-subtext'>
          <div className='flex items-center gap-3'>
            <a
              href='#start'
              aria-label='Meowly — wróć na początek strony'
              className='shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-border dark:focus-visible:outline-border'
            >
              <img
                src='/logo-marketing.png'
                alt='Meowly'
                className='h-8 w-auto object-contain'
              />
            </a>
            <span>Koty w Twojej okolicy.</span>
          </div>
          <div className='flex items-center gap-5 font-bold'>
            {!privacyPolicyDisabled && (
              <Link
                className='hover:text-light-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-border dark:hover:text-text dark:focus-visible:outline-border'
                to='/polityka-prywatnosci'
              >
                Polityka prywatności
              </Link>
            )}
            <Link
              className='hover:text-light-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-border dark:hover:text-text dark:focus-visible:outline-border'
              to='/login'
            >
              Logowanie
            </Link>
            <Link
              className='hover:text-light-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-border dark:hover:text-text dark:focus-visible:outline-border'
              to='/register'
            >
              Rejestracja
            </Link>
          </div>
        </div>
      </footer>

      <ReportInfoDialog />
    </div>
  );
}

const features = [
  {
    title: "Odkrywaj, działaj i ucz się podczas wykonywania misji w twojej okolicy",
    Icon: MapPin,
  },
  {
    title: "Twoje działania mają wpływ na życie kotów i pomoc fundacjom",
    Icon: Heart,
  },
  {
    title: "Zbieraj punkty, awansuj na kolejne poziomy i odblokowuj nowe misje",
    Icon: Award,
  },
  {
    title: "Dołącz do osób, które kochają koty i chcą zmieniać świat na lepsze",
    Icon: PawPrint,
  },
];

const cats = [
  { name: "Tofik", description: "Bardzo przyjazny kotek, lubi zabawę..." },
  { name: "Łapa", description: "Bardzo towarzyska..." },
];