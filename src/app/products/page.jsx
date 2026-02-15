import Products from "@/Components/Products"


function ProductPage() {

  return (
    <div className='container mx-auto'>
        <h1 className="text-lg py-3">All Products</h1>
        <Products/>
    </div>
  )
}

export default ProductPage