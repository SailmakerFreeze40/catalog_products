import classes from "./ProductCard.module.css";
import { useState } from 'react'

interface ProductCardProps {
  card: {
    id: number;
    name: string;
    price: number;
    image: string;
  };
  addCard: (id: number, qty: number) => void
}

export const ProductCard = ({ card, addCard }: ProductCardProps) => {
  const [localCount, setLocalCount] = useState(1);
  const nameParts = card.name.split(" - ");
  const productName = nameParts[0];
  const productWeight = nameParts[1];

  return (
    <div key={card.id} className={classes.container}>
      <img src={card.image} className={classes.img}></img>
      <div className={classes.container_middle}>
        <span className={classes.left}>{productName}</span>
        <span className={classes.right}>{productWeight}</span>
        <div className={classes.minusPlusB}>
          <button
            onClick={() => setLocalCount(c => Math.max(1, c-1))}
            className={`${classes.IconButtons} ${classes.MinusButton}`}
            id={card.id.toString()}
          ></button>
          <span>{localCount}</span>
          <button
            onClick={() => setLocalCount(c => c+1)}
            className={`${classes.IconButtons} ${classes.PlusButton}`}
            id={card.id.toString()}
          ></button>
        </div>
      </div>
      <div className={classes.container_footer}>
        <span className={classes.span}>$ {card.price}</span>
        <button
          aria-label={productName}
          onClick={() => addCard(card.id, localCount)}
          id={card.id.toString()}
          className={`${classes.AddCardButton} ${classes.specialButton}`}
        ></button>
      </div>
    </div>
  );
};
