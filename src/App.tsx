import { useEffect, useState } from "react"
import { getProducts } from "./api/productApi"
import ProductCard from "./components/ProductCard"

function App() {

  const [products, setProducts] = useState<any[]>([])

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    const data = await getProducts()
    setProducts(data)
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>Products</h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "20px"
      }}>
        {products.map((p) => (
          <ProductCard
            key={p.id}
            title={p.title}
            price={p.price}
            image={p.productImg}
          />
        ))}
      </div>

    </div>
  )
}

export default App