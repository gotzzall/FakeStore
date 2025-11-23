import { useEffect, useState } from "react";
import ProductSection from "./components/Product/ProductSection";
import HeaderSection from "./components/header/HeaderSection";

function FakeStorePage() {
    const FAKE_API_URL = import.meta.env.VITE_FAKE_API_URL;
    const [products, setProducts] = useState([]);
    const [reload, setReload] = useState(false);

    useEffect(() => {
        const controller = new AbortController();

        async function getAllProducts() {
            try {
                const response = await fetch(`${FAKE_API_URL}/products`, {
                    signal: controller.signal
                });
                const data = await response.json();
                if (response.ok) {
                    setProducts(data);
                }
            } catch (error) {
                // Esto se coloca para evitar el error cuando está en dev y el strict mode recarga dos veces
                if (error.name !== "AbortError") {
                    console.error(error);
                }
            }
        }

        getAllProducts();

        return () => controller.abort();

    }, [FAKE_API_URL, reload]);

    return (
        <div className="">
            {/* Header */}
            <HeaderSection />
            {/* Products */}
            {products && <ProductSection elements={products} />}
        </div>
    )
}

export default FakeStorePage; 