export default function ProductCard({product}){
    return(
        <>
        <img src={product.thumbnail} alt={product.title}/>
        <div>
            <h3>{product.title}</h3>
            <p>{product.category}</p>
            <p>{product.description}</p>
            <div>
                <h3>${product.price}</h3>
                <span>{product.rating}</span>
            </div>
            <button>add to cart</button>
        </div>
        </>
    )
}