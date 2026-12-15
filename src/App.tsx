import { useState, useEffect } from "react";
import "@mantine/core/styles.css";
import { MantineProvider, Center, Loader } from "@mantine/core";
import "./App.css";
import { Header } from "./components/Header/Header.tsx";
import { Body } from "./components/Body/Body.tsx";
import { OpenCart } from "./components/OpenCart/OpenCart.tsx";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

function App() {
  const [cart, setCart] = useState<Record<number, number>>({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const addCard = (id: number, qty: number) => {
    setCart((prev) => ({
      ...prev, [id]: (prev[id] || 0) + qty,
    }));
  };

  const totalCount = Object.values(cart).reduce((sum, item) => sum + item, 0)

  const updateCart = (id: number, delta: number) => {
    setCart((prev) => {
      const currentCount = prev[id] || 0;
      const newCount = currentCount + delta;
      if (newCount <= 0) {
        const newCart = { ...prev };
        delete newCart[id];
        return newCart;
      }
      return { ...prev, [id]: newCount };
    });
  };

  const cartItems = Object.entries(cart);
  let totalPrice = 0;
  for (const [id, count] of cartItems) {
    const product = allProducts?.find((p) => p.id === Number(id));
    if (product) {
      totalPrice += product.price * count;
    }
  }

  const onCartClick = () => {
    if (isModalOpen) {
      setIsModalOpen(false);
    } else {
      setIsModalOpen(true);
    }
  };

  useEffect(() => {
    fetch(
      "https://res.cloudinary.com/sivadass/raw/upload/v1535817394/json/products.json",
    )
      .then((res) => res.json())
      .then((data) => {
        setAllProducts(data);

        setIsLoading(false);
      })
      .catch((error) => {
        console.error("Ошибка", error);
        setIsLoading(false);
      });
  }, []);

  return (
    <MantineProvider>
      <div style={{ maxWidth: "1440px", margin: "0 auto", width: "100%",position:'relative' }}>
        <Header
          onCartClick={onCartClick}
          totalCount={totalCount}
          cartModal={
          isModalOpen ? (
             <OpenCart
            cart={cart}
            updateCart={updateCart}
            onClose={() => setIsModalOpen(false)}
            allProducts={allProducts}
            totalPrice={totalPrice}
          />
          ) : null
          }
        />
        <h2 style={{ marginLeft: "85px" }}>Catalog</h2>
        {isLoading ? (
          <Center h={400}>
            <Loader color="green" size="xl" type="dots" />
          </Center>
        ) : (
          <Body allProducts={allProducts} addCard={addCard} />
        )}
      </div>
    </MantineProvider>
  );
}

export default App;
