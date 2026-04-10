import { useEffect, useState } from "react"
import ProductContainer from "./ProductContainer"

function App() {
  const [products,setProducts] = useState([])

  const [filter,setFilter] = useState('all')

  useEffect(()=>{
    fetch('https://dummyjson.com/products')
    .then(res=>res.json())
    .then(data=>{
      console.log(data)
      setProducts(data.products)
    })
  },[])

  const categorys = [...new Set(products.map(p=>p.category))]

  const filterProduct = products.filter(p=>{
    if(filter==='all') return true
    return p.category === filter
  })

  return (
    <>
      <h1>Product List</h1>
      <hr />
      <p>Current Category:{filter},amount:{filterProduct.length}</p>
      {
        categorys.map(c=>(
          <button key={c} onClick={()=>setFilter(c)}>
            {c}
          </button>
        ))
      }

      <button onClick={()=>setFilter('all')}>
        Show all products
      </button>

      <ProductContainer products={filterProduct} />
      <hr />
      {/* <pre>{JSON.stringify(products[0],null,2)}</pre> */}
    </>
  )
}

export default App
