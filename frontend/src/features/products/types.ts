export interface Product {
  id: number
  name: string
  description: string
  price: number
  stock: number
  imageUrl: string | null
}

export interface ProductsResponse {
  data: Product[]
  page: number
  limit: number
  count: number
}
export interface Category {
  id: number
  name: string
  description: string
}

export interface CategoriesResponse {
  data: Category[]
  page: number
  limit: number
  count: number
}
