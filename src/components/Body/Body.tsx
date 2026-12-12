import classes from "./Body.module.css";
import { SimpleGrid } from "@mantine/core";
import { ProductCard } from "../ProductCard/ProductCard";

interface BodyProps {
  cart: Record<number, number>;
  updateCart: (id: number, delta: number) => void;
  allProducts: AllProductsProps[];
}

interface AllProductsProps {
  id: number;
  name: string;
  price: number;
  image: string;
}

export const Body = ({ cart, updateCart, allProducts }: BodyProps) => {
  return (
    <div className={classes.body}>
      <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="lg">
        {allProducts.map((card) => {
          const count = cart[card.id] || 0;
          return (
            <ProductCard
              key={card.id}
              card={card}
              count={count}
              updateCart={updateCart}
            />
          );
        })}
      </SimpleGrid>
    </div>
  );
};
