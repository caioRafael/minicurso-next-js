interface ProductPageProps{
    params: Promise<{
        id: string
    }>
}

export default async function ProductPage({params}: ProductPageProps){
    const {id} = await params
    return(
        <div className="flex items-center justify-center">
            <strong>Pagina de produtos</strong>
            <h1>{id}</h1>
        </div>
    )
}