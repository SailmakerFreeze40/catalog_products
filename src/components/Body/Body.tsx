import classes from "./Body.module.css";
import { SimpleGrid } from "@mantine/core";
import { ProductCard } from "../ProductCard/ProductCard";

interface BodyProps {
  allProducts: AllProductsProps[];
  addCard: (id: number, qty: number) => void;
}

interface AllProductsProps {
  id: number;
  name: string;
  price: number;
  image: string;
}

export const Body = ({ allProducts, addCard }: BodyProps) => {
  return (
    <div className={classes.body}>
      <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="lg">
        {allProducts.map((card) => {
          return (
            <ProductCard
              key={card.id}
              card={card}
              addCard={addCard}
            />
          );
        })}
      </SimpleGrid>
    </div>
  );
};
