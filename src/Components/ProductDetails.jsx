import React, { useContext } from 'react'
import PropTypes from 'prop-types';
import { UserContext } from '../App';

const ProductDetails = ({deepName ="BPLTV", deepPrice = 2000, deepDescription = "ColorTV"}) => {   
  
  let {user} = useContext( UserContext )
  console.log(user)
  
  return (
    <section>
      <h1>{deepName}</h1>
      <h1>{deepPrice}</h1>
      <h1>{deepDescription}</h1>
       <h1>{user.name}</h1>
        <h1>{user.age}</h1>
         <h1>{user.email}</h1>
    </section>
  )
}

export default ProductDetails


ProductDetails.propTypes = {
    deepName : PropTypes.number.isRequired,
    deepPrice : PropTypes.number.isRequired,
    deepDescription : PropTypes.string.isRequired
}