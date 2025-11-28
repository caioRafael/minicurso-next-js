'use server'

export async function createProduct(){
    const data = {
        title: "New Product",
        price: 10,
        description: "A description",
        categoryId: 1,
        images: ["https://placehold.co/600x400"]
    }

    console.log('teste função', data)

    const response = await fetch('https://api.escuelajs.co/api/v1/products/',{
        method: 'POST',
        body: JSON.stringify(data)
    })

    const responseJson = await response.json()

    console.log('teste função: ', responseJson)
}