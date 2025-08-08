import { CATEGORIES } from "@/lib/constants";

export type Category = (typeof CATEGORIES)[number];

export type ShoppingItem = {
  id: string;
  name: string;
  completed: boolean;
  price: number;
  category: Category;
};
