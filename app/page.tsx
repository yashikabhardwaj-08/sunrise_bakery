import ItemCard from "@/components/ItemCard";
import Reviews from "@/components/Reviews";
import { items } from "@/lib/menu";
import { countSoldOut } from "@/lib/helpers";

// TODO (Task 4b): use next/image for the hero picture below.
// TODO (Task 5a): load Reviews lazily with next/dynamic instead of the normal import above.

export default function HomePage() {
  return (
    <div>
      <img src="/hero.svg" alt="Fresh bread on a wooden board" width={1200} height={400} className="hero" />
      <h1>Today&apos;s menu</h1>
      <p>{countSoldOut(items)} items sold out today.</p>
      <div className="grid">
        {items.map((item) => (
          <ItemCard item={item} />
        ))}
      </div>
      <Reviews />
    </div>
  );
}
