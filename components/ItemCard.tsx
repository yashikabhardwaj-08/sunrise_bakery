// 4a (3 marks) · components/ItemCard.tsx: Add import Image from "next/image";. Show the item picture with <Image>. Use src={item.image}, an alt that is the item name, width={400}, height={300} and sizes="(max-width: 600px) 100vw, 240px".

"use client";

import { Item } from "@/lib/types";
import {useState} from "react";
import Image from "next/image";



// TODO (Task 3a): replace this inline type with a named interface Props.
export default function ItemCard({ item }: { item: Item }) {
  interface Props {
    item: Item;
  }
  // TODO (Task 3b): add the quantity state here.
  
  return (
    <div className="item">
  
      {item.stock === 0 && <span className="badge">Sold out</span>}
    <Image
    src= {item.image}
    alt= {item.name}
    width= {400}
    height= {300}
    sizes= "(max-width: 600px) 100vw, 240px"
    className= "image"
    />

      <h3>{item.name}</h3>
      <p>Price: ${item.price.toFixed(2)}</p>
      <p>Stock: {item.stock}</p>
      <button>Add to Basket</button>
    </div>
  );
}


