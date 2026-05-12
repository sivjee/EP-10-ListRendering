import React from 'react'
import { useState } from 'react'
import ProductItem from './ProductItem'

const Shop = () => {
    
    let [product, setProduct] = useState({name: "Nokia", price : 10000, description : "Basic Model"})

  return (
    <div>
      <h1>Welcome to My Shop </h1>
      <ProductItem productList = {product}/>
    </div>
  )
}

export default Shop
