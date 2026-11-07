"use client";

import { Item } from "@/lib/types";

// TODO (Task 3a): replace this inline type with a named interface Props.
export default function ItemCard({ item }: { item: Item }) {
  // TODO (Task 3b): add the quantity state here.

  return (
    <div className="item">
      {/* TODO (Task 3c): sold-out badge */}
      {/* TODO (Task 4a): picture with next/image */}
      <h3>{item.name}</h3>
      {/* TODO (Task 3d): price, stock label, buttons and the basket line */}
    </div>
  );
}
