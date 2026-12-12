import { Modal } from "../Modal/Modal";
import cartEmpty from "../../assets/cart_empty.svg";
import classes from "./OpenCart.module.css";
import minusButton from "../../assets/minus-button.svg";
import plusButton from "../../assets/plus-button.svg";

interface OpenCartProps {
  cart: Record<number, number>;
  updateCart: (id: number, delta: number) => void;
  onClose: () => void;
  allProducts: AllProductsProps[];
  totalPrice: number;
}
interface AllProductsProps {
  id: number;
  name: string;
  price: number;
  image: string;
}

export const OpenCart = ({
  cart,
  updateCart,
  onClose,
  allProducts,
  totalPrice,
}: OpenCartProps) => {
  const cartItems = Object.entries(cart);
  return (
    <Modal onClose={onClose}>
      {cartItems.length === 0 ? (
        <div className={classes.emptyCart}>
          <img src={cartEmpty}></img>
          <div className={classes.Text}>You cart is empty!</div>
        </div>
      ) : (
        <div className={classes.completeProductCard}>
          {cartItems.map(([id, count], index) => {
            const isLast = index === cartItems.length - 1;
            const product = allProducts?.find((p) => p.id === Number(id));
            if (!product) return null;
            const nameParts = product.name.split(" - ");
            const name = nameParts[0];
            const weight = nameParts[1];

            return (
              <div
                key={id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: isLast ? "16px 0 26px 0" : "16px 0",
                  justifyContent: "space-between",
                  borderBottom: isLast ? "none" : "1px solid #DEE2E6",
                }}
              >
                <div className={classes.cartIntro}>
                  <img
                    src={product.image}
                    alt={name}
                    className={classes.eatImage}
                  />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: "18px" }}>
                      {name}
                    </div>
                    <div className={classes.productPrice}>${product.price}</div>
                  </div>
                  <div className={classes.productWeight}>{weight}</div>
                </div>
                <div className={classes.Btn}>
                  <button
                    className={`${classes.IconButtons} ${classes.MinusButton}`}
                    onClick={() => updateCart(Number(id), -1)}
                  >
                    <img src={minusButton} alt="minus" />
                  </button>
                  <span style={{ fontWeight: 600 }}>{count}</span>
                  <button
                    className={`${classes.IconButtons} ${classes.PlusButton}`}
                    onClick={() => updateCart(Number(id), 1)}
                  >
                    <img src={plusButton} alt="plus" />
                  </button>
                </div>
              </div>
            );
          })}
          <div className={classes.productTotal}>
            <span className={classes.footerSpan}>Total</span>
            <span className={classes.footerSpan}>$ {totalPrice}</span>
          </div>
        </div>
      )}
    </Modal>
  );
};
