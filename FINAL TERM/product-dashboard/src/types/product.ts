export type Product = {
    id: number,
    name: string,
    description: string | null,
    price: number | string,
    stock: number,
    category: string,
    isActive: boolean,
    createdAt: string,
    updatedAt: string
}

export type ProductListResponse = {
    message: string,
    count: number,
    data: Product[]
}

export type ProductResponse = {
    message: string,
    data: Product
}

export type ProductFormData = {
    name: string,
    description?: string,
    price: number,
    stock?: number,
    category: string,
    isActive?: boolean
}