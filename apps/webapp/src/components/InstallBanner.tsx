import { useEffect, useState } from 'react';
import { isInsideTelegram } from '../telegram';
import { useTranslation } from '../i18n/LocaleContext';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const TEXT: Record<string, { title: string; install: string; ios: string; close: string }> = {
  uz: { title: 'DriveMaster’ni telefonga o‘rnating', install: 'O‘rnatish', ios: 'iPhone: Ulashish ⬆︎ tugmasini bosing, so‘ng “Bosh ekranga qo‘shish”.', close: 'Yopish' },
  ru: { title: 'Установите DriveMaster на телефон', install: 'Установить', ios: 'iPhone: нажмите «Поделиться» ⬆︎, затем «На экран „Домой“».', close: 'Закрыть' },
  en: { title: 'Install DriveMaster on your phone', install: 'Install', ios: 'iPhone: tap Share ⬆︎, then “Add to Home Screen”.', close: 'Close' },
  pl: { title: 'Zainstaluj DriveMaster na telefonie', install: 'Zainstaluj', ios: 'iPhone: stuknij Udostępnij ⬆︎, potem „Do ekranu początkowego”.', close: 'Zamknij' },
  uk: { title: 'Встановіть DriveMaster на телефон', install: 'Встановити', ios: 'iPhone: натисніть «Поділитися» ⬆︎, потім «На початковий екран».', close: 'Закрити' },
};
const DISMISS_KEY = 'dm_install_dismissed_at';
const DISMISS_DAYS = 7;

function isStandalone(): boolean {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function recentlyDismissed(): boolean {
  const at = Number(localStorage.getItem(DISMISS_KEY) || 0);
  return Date.now() - at < DISMISS_DAYS * 864e5;
}

/** Install offer for the website (not shown inside Telegram or in the installed app). */
export function InstallBanner() {
  const { locale } = useTranslation();
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [hidden, setHidden] = useState(() => isInsideTelegram() || isStandalone() || recentlyDismissed());
  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent) && !/crios|fxios/i.test(navigator.userAgent);

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => setHidden(true);
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  if (hidden || (!deferred && !isIos)) return null;
  const t = TEXT[locale] ?? TEXT.uz;

  const close = () => {
    localStorage.setItem(DISMISS_KEY, String(Date.now()));
    setHidden(true);
  };
  const install = async () => {
    if (!deferred) return;
    await deferred.prompt();
    const { outcome } = await deferred.userChoice;
    setDeferred(null);
    if (outcome === 'accepted') setHidden(true);
  };

  return (
    <div
      role="region"
      aria-label={t.title}
      style={{
        position: 'fixed', left: 12, right: 12, bottom: 'calc(12px + env(safe-area-inset-bottom))', zIndex: 50,
        display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderRadius: 16,
        background: 'var(--dm-card)', border: '1px solid var(--dm-border)', color: 'var(--dm-text)',
        boxShadow: 'var(--dm-shadow-lg)', maxWidth: 520, margin: '0 auto',
      }}
    >
      <img src="/app/icons/icon-192.png" alt="" width={40} height={40} style={{ borderRadius: 10, flex: '0 0 auto' }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 700, fontSize: 15 }}>{t.title}</div>
        {!deferred && isIos && <div style={{ fontSize: 13, color: 'var(--dm-text-muted)', marginTop: 2 }}>{t.ios}</div>}
      </div>
      {deferred && (
        <button type="button" onClick={install} style={{ minHeight: 44, padding: '0 16px', borderRadius: 12, border: 0, background: 'var(--dm-orange)', color: '#14171A', fontWeight: 700, font: 'inherit', cursor: 'pointer' }}>
          {t.install}
        </button>
      )}
      <button type="button" onClick={close} aria-label={t.close} style={{ width: 44, height: 44, borderRadius: 12, border: 0, background: 'transparent', color: 'var(--dm-text-muted)', fontSize: 22, cursor: 'pointer' }}>
        ×
      </button>
    </div>
  );
}
