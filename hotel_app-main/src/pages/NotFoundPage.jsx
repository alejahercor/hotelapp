import { Link } from "react-router-dom"

export default function NotFoundPage() {
  return (
    <div style={{display:"flex", justifyContent:"center"}}>
      <h1 style={{margin:"30px"}}>Error 404, página no encontrada</h1>
      <Link to="/">Ir a HomePage</Link>
    </div>
  )
}
