import { useEffect, useState } from "react";
import type { Locale } from "../../i18n/locales";
import { load, onGame, rankOf, xpBar } from "../../lib/game";

export default function NavXp({ locale }: { locale: Locale }) {
  const [xp, setXp] = useState(0);
  useEffect(() => {
    const paint = () => setXp(load().xp);
    paint();
    return onGame("achievement", paint);
  }, []);
  const rank = rankOf(xp);
  return <span className="xp-nav">[{xpBar(xp)}] {rank[locale]}</span>;
}
