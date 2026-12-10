// TODO (Task 5c): add this page's own metadat
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sunrise Bakery",
  description: "Welcome to my Bakery. Have a good experience.",
};

export default function AboutPage() {
  return (
    <div>
      <h1>About Sunrise Bakery</h1>
      <p>We are a family bakery. We bake before sunrise so everything is fresh when you arrive.</p>
    </div>
  );
}
