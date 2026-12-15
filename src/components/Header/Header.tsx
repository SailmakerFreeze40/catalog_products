import { Badge } from "@mantine/core";
import VegShopImg from "../../assets/logo-Vegetable.svg";
import classes from "./Header.module.css";

interface HeaderProps {
  onCartClick: () => void;
  totalCount: number;
  cartModal?: React.ReactNode;
}

export const Header = ({ onCartClick, totalCount, cartModal }: HeaderProps) => {
  return (
      <div className={classes.top}>
        <img src={VegShopImg} className={classes.vegetable} />
        <div className={classes.cartWrapper}>
        <button
          className={classes.cart}
          onClick={onCartClick}
          aria-label="Cart"
        >
          {totalCount > 0 && (
            <Badge c="black" bg="white" px="6" style={{ marginRight: "100px" }}>
              {totalCount}
            </Badge>
          )}
        </button>
        {cartModal}
      </div>
      </div>
  );
};
