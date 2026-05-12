import React from 'react'
import ProductDetails from './ProductDetails'

// const ProductItem = (props) => {   
    // Destrutcturing props
   // let {productList} = props
 //   console.log(productList)
    //or param itself we do Destrutcturing
const ProductItem = ({productList}) => {  
    
  return (
    <div>           
        <ProductDetails 
      
        deepPrice = {productList.price}
        deepDescription = {productList.description}
        />

    </div>
  )
}

export default ProductItem
