function ProductCard({ image, title, price }) {
    return (
        <div className="hover:shadow-xl rounded-2xl p-4 relative bg-white  hover:scale-105 duration-300">
            <img src={image} className="w-full h-80 object-contain" />
            <div className="absolute bottom-0 left-0 right-0 p-4 h-28 m-4 bg-white/80 rounded-2xl shadow-md ">
                <p className="text-sm">{title}</p>
                <p className="font-bold text-2xl mt-1">${price}</p>
            </div>
        </div>
    );
}

export default ProductCard;