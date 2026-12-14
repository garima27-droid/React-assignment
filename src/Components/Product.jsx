import React from 'react'
import useFetch from '../hooks/useFetch'
import './style.css'
const Product = () => {
 
    const {data,loading,error} = useFetch("https://dummyjson.com/products")   
  
  if(loading){
   return <p className='load'>loading...</p>
  }
 if(error){
 return <p className='err'>Error:{error.message}  </p>
 }
 <h1>Photos</h1>
  return (
    <div >
      <div className='header'>
        
      <h1 className='ph'>Photos</h1>
      </div>
    <div className='product-grid'>
      
   {data?.products?.map((product)=>(
          <div className='product-cart' key={product.id}>{product.title}
           <img src={product.thumbnail} alt={product.title} loading="lazy" />
           </div>
        ))}
    </div>
    </div>
  )

}
export default Product