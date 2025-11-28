'use client'
import { createProduct } from "@/actions/create-prduct";
import Button from "@/components/button";
import { useRouter } from "next/navigation";

export default function NewProductPage(){
    const {push} = useRouter()

    const submit = async () => {
        console.log('teste de botão')
        await createProduct()
        push('/products')
    }
     return(
        <div className="flex w-full h-full items-center justify-center">
            <Button onClick={submit} >Atualizar teste</Button>
        </div>
    )
}