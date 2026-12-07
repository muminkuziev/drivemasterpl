import { pickLandingLang } from './language.util';

describe('pickLandingLang', () => {
  it('defaults to uz without a header', () => {
    expect(pickLandingLang(undefined)).toBe('uz');
    expect(pickLandingLang('')).toBe('uz');
  });
  it('maps regional tags to the base language', () => {
    expect(pickLandingLang('ru-RU,ru;q=0.9,en;q=0.8')).toBe('ru');
    expect(pickLandingLang('uk-UA')).toBe('uk');
    expect(pickLandingLang('pl-PL,pl;q=0.9')).toBe('pl');
  });
  it('respects q values and skips unsupported languages', () => {
    expect(pickLandingLang('de-DE,de;q=0.9,en;q=0.5,ru;q=0.7')).toBe('ru');
    expect(pickLandingLang('fr;q=1,en;q=0.1')).toBe('en');
    expect(pickLandingLang('en;q=0')).toBe('uz');
  });
  it('falls back to uz for unsupported languages', () => {
    expect(pickLandingLang('de,fr')).toBe('uz');
    expect(pickLandingLang('*')).toBe('uz');
  });
});
