/**
 * DriveMaster 2.0 is fully free (owner decision 2026-12-07): every user gets all theory
 * content (text, images, video), road signs, the exam simulator and psych tests.
 * `User.isPremium` stays in the database untouched; the payments table is kept as history.
 * The THEORY_FREE_FOR_ALL env variable is no longer read.
 */
export function isTheoryFreeForAll(): boolean {
  return true;
}
