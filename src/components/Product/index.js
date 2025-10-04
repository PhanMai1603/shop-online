import { useEffect, useState } from "react";
import { getProducts } from "../../services/productsService";
import "./Product.scss";
import ProductItem from "./ProductIem";
function Product() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchApi = async () => {
      const result = await getProducts();
      setProducts(result);
      // console.log(result);
    };
    fetchApi();
  }, []);

  console.log(products);
  return (
    <>
      {products.length > 0 && (
        <div className="product">
          {products.map((item) => (
            <ProductItem item={item} key={item.id} />
          ))}
        </div>
      )}
    </>
  );
}
export default Product;
