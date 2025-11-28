import { ProductList } from "@/components/product-list"
import { Product } from "@/types/types"

export default async function ProductsPage(){

    const response = await fetch('https://api.escuelajs.co/api/v1/products')
    const data = await response.json()
    return(
        <div className="max-w-4xl mx-auto mt-4">
            <strong>Pagina de produtos</strong>
            {/* {JSON.stringify(data)} */}
            <ProductList products={data as Product[]}/>
        </div>
    )
}