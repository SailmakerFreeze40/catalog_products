import { Badge } from "@mantine/core";
import VegShopImg from "../../assets/logo-Vegetable.svg";
import classes from "./Header.module.css";

interface HeaderProps {
  onCartClick: () => void;
  cartCount: number;
  totalPrice: number;
}

export const Header = ({ onCartClick, cartCount, totalPrice }: HeaderProps) => {
  return (
    <>
      <div className={classes.top}>
        <img src={VegShopImg} className={classes.vegetable} />
        <button
          className={classes.cart}
          onClick={onCartClick}
          aria-label="Cart"
        >
          {cartCount > 0 && (
            <Badge c="black" bg="white" px="6" style={{ marginRight: "75px" }}>
              {cartCount}
            </Badge>
          )}
          {totalPrice > 0 && (
            <span className={classes.productPrice}>${totalPrice}</span>
          )}
        </button>
      </div>
    </>
  );
};
