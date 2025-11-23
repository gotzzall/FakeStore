import { useState } from "react";
import ProductCard from "./components/ProductCard";

function ProductSection({ elements }) {
    const [filterElements, setFilterElements] = useState(null);
    
    const list = elements.map(it => <ProductCard key={it.id} image={it.image} title={it.title} price={it.price} />);

    function handlerFilter({ target }) {
        const filtered = elements.filter(element => {return element.title.includes(target.value)})
        setFilterElements (filtered.map(it => <ProductCard key={it.id} image={it.image} title={it.title} price={it.price} />));
    }

    return (
        <div>
            <div className="p-4">
                <input className="shadow w-full rounded-2xl p-2 selection:none" onChange={handlerFilter} placeholder="Search your favorite element" />
            </div>
            <div className="grid grid-cols-4 gap-4 p-4">
                {filterElements ? filterElements : list}
            </div>
        </div>
    );
}

export default ProductSection;