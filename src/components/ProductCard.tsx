type Props = {
  title: string
  price: number
  image: string
}

export default function ProductCard({ title, price, image }: Props) {
  return (
    <div style={{
      border: "1px solid #ddd",
      padding: "15px",
      borderRadius: "8px"
    }}>
      <img src={image} width="100%" />
      <h3>{title}</h3>
      <p>${price}</p>
    </div>
  )
}