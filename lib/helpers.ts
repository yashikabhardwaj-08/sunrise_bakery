import { Item } from "./types";

// TODO (Task 1b): give symbol a default value of "$" and return the symbol followed by the price.
export function formatPrice(price: number, symbol: string = "$"): string {
  return `${symbol}${price}`;
}

// TODO (Task 1b): apply the discount rule from the brief.
export function orderTotal(price: number, qty: number): number {
  const total = price * qty;
  if (qty >= 10) {
    return total * 0.9;
  };
  return total;
}


// TODO (Task 1b): return the label for each stock count, as described in the brief.
export function stockLabel(count: number): string {
  switch (true) {
    case count === 0:
      return "Sold Out" ;
    case count === 1:
        return "Last One";
        
    default:
      return "In Stock";  
  };

}

// TODO (Task 1b): count the items whose stock is 0.
export function countSoldOut(items: Item[]): number {
  let soldOutCount = 0;
  for (const item of items) {
    if (item.stock === 0) {
      soldOutCount++;
    }
  }
  return soldOutCount;
}
