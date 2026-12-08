import { useEffect, useState } from "react";
import { load, onGame, rankOf, xpBar } from "../../lib/game";

export default function NavXp({ locale }: { locale: "es" | "en" }) {
  const [xp, setXp] = useState(0);
  useEffect(() => {
    const paint = () => setXp(load().xp);
    paint();
    return onGame("achievement", paint);
  }, []);
  const rank = rankOf(xp);
  return <span className="xp-nav">[{xpBar(xp)}] {locale === "es" ? rank.es : rank.en}</span>;
}
