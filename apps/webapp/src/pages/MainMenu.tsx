import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BottomNav } from '../components/BottomNav';
import { Icon, type IconName } from '../components/Icons';
import { Speedometer } from '../components/Speedometer';
import { BrandMark } from '../components/BrandMark';
import { getLastResult } from '../lastResult';
import { useTranslation, type Locale } from '../i18n/LocaleContext';

const LANGS: { code: Locale; label: string }[] = [
  { code: 'uz', label: "O'zbekcha" },
  { code: 'ru', label: 'Русский' },
  { code: 'en', label: 'English' },
  { code: 'pl', label: 'Polski' },
  { code: 'uk', label: 'Українська' },
];

const TXT: Record<Locale, Record<string, string>> = {
  uz: { tag: 'WORD QOIDALARI', title: 'Haqiqiy imtihondek sinov', sub: '32 savol · 25 daqiqa · 74 ball', start: 'Boshlash', last: 'OXIRGI NATIJA', none: 'Hali imtihon topshirilmagan', noneSub: "O'tish uchun 68 ball kerak", sections: "Bo'limlar", sim: 'Simulyator', unit: 'ball', lang: 'Til' },
  ru: { tag: 'ПРАВИЛА WORD', title: 'Тест как настоящий экзамен', sub: '32 вопроса · 25 минут · 74 балла', start: 'Начать', last: 'ПОСЛЕДНИЙ РЕЗУЛЬТАТ', none: 'Экзамен ещё не сдавали', noneSub: 'Для сдачи нужно 68 баллов', sections: 'Разделы', sim: 'Симулятор', unit: 'баллов', lang: 'Язык' },
  en: { tag: 'WORD RULES', title: 'A test like the real exam', sub: '32 questions · 25 min · 74 points', start: 'Start', last: 'LAST RESULT', none: 'No exam taken yet', noneSub: 'You need 68 points to pass', sections: 'Sections', sim: 'Simulator', unit: 'points', lang: 'Language' },
  pl: { tag: 'ZASADY WORD', title: 'Test jak prawdziwy egzamin', sub: '32 pytania · 25 min · 74 pkt', start: 'Zacznij', last: 'OSTATNI WYNIK', none: 'Nie zdawano jeszcze egzaminu', noneSub: 'Do zdania potrzeba 68 pkt', sections: 'Działy', sim: 'Symulator', unit: 'pkt', lang: 'Język' },
  uk: { tag: 'ПРАВИЛА WORD', title: 'Тест як справжній іспит', sub: '32 питання · 25 хв · 74 бали', start: 'Почати', last: 'ОСТАННІЙ РЕЗУЛЬТАТ', none: 'Іспит ще не складали', noneSub: 'Для складання потрібно 68 балів', sections: 'Розділи', sim: 'Симулятор', unit: 'балів', lang: 'Мова' },
};

type Tile = { icon: IconName; to: string; label: string; tone: string };

export function MainMenu() {
  const navigate = useNavigate();
  const { t, locale, setLocale } = useTranslation();
  const [langOpen, setLangOpen] = useState(false);
  const x = TXT[locale] ?? TXT.uz;
  const last = getLastResult();

  const tiles: Tile[] = [
    { icon: 'book', to: '/theory', label: t('home.quick.tests'), tone: 'blue' },
    { icon: 'warn', to: '/signs', label: t('home.quick.signs'), tone: 'orange' },
    { icon: 'star', to: '/exam', label: x.sim, tone: 'blue' },
    { icon: 'brain', to: '/psych', label: t('mainMenu.item.psych.title'), tone: 'green' },
    { icon: 'map', to: '/roadmap', label: t('mainMenu.item.roadmap.title'), tone: 'teal' },
    { icon: 'pin', to: '/word-centers', label: t('mainMenu.item.wordCenters.title'), tone: 'red' },
    { icon: 'car', to: '/driver', label: t('mainMenu.item.driver.title'), tone: 'violet' },
    { icon: 'alert', to: '/violations', label: t('mainMenu.item.violations.title'), tone: 'amber' },
  ];

  return (
    <div className="dx dm-enter">
      <span className="dx-swoosh" aria-hidden="true" />
      <header className="dx-top">
        <BrandMark size={42} />
        <div className="dx-hello">
          <p>{t('home.hello')}</p>
          <h1>
            DriveMaster <span className="dx-ai">AI</span>
          </h1>
        </div>
        <div className="dx-lang">
          <button type="button" className="dx-round" onClick={() => setLangOpen((o) => !o)} aria-expanded={langOpen} aria-label={x.lang}>
            {locale.toUpperCase()}
          </button>
          {langOpen && (
            <div className="dx-lang-menu" role="menu">
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  role="menuitem"
                  className={l.code === locale ? 'is-active' : ''}
                  onClick={() => {
                    setLocale(l.code);
                    setLangOpen(false);
                  }}
                >
                  {l.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </header>

      <button type="button" className="dx-banner dm-press" onClick={() => navigate('/exam')}>
        <img src="/app/img/hero-car.webp" alt="" width={800} height={405} />
        <span className="dx-banner-shade" />
        <span className="dx-banner-body">
          <span className="dx-chip">{x.tag}</span>
          <span className="dx-banner-title">{x.title}</span>
          <span className="dx-banner-sub">{x.sub}</span>
          <span className="dx-banner-cta">
            {x.start}
            <Icon name="chevron" size={16} strokeWidth={2.6} />
          </span>
        </span>
      </button>

      <button type="button" className="dx-card dx-result dm-press" onClick={() => navigate('/exam')}>
        <Speedometer value={last?.score ?? 0} max={last?.maxScore ?? 74} size={104} ariaLabel={last ? `${x.last}: ${last.score} / ${last.maxScore}` : x.none} />
        <span className="dx-result-body">
          <span className="dx-over">{x.last}</span>
          {last ? (
            <>
              <span className="dx-score">
                {last.score}
                <small> / {last.maxScore} {x.unit}</small>
              </span>
              <span className={last.passed ? 'dx-ok' : 'dx-bad'}>{last.passed ? t('exam.passed') : t('exam.failed')}</span>
            </>
          ) : (
            <>
              <span className="dx-none">{x.none}</span>
              <span className="dx-muted">{x.noneSub}</span>
            </>
          )}
        </span>
        <Icon name="chevron" size={20} style={{ color: '#9AB0CF' }} />
      </button>

      <h2 className="dx-h2">{x.sections}</h2>
      <div className="dx-grid">
        {tiles.map((tile) => (
          <button key={tile.to} type="button" className="dx-tile dm-press" onClick={() => navigate(tile.to)}>
            <span className={`dx-ico tone-${tile.tone}`}>
              <Icon name={tile.icon} size={24} strokeWidth={2} />
            </span>
            <span className="dx-tile-label">{tile.label}</span>
          </button>
        ))}
      </div>

      <div className="dx-spacer" />
      <BottomNav />
    </div>
  );
}
