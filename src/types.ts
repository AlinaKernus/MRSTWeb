export type Category = 'Письмо' | 'Бумага' | 'Творчество' | 'Организация' | 'Школа'

export type Product = {
  id: string
  name: string
  price: number
  category: Category
  image: string
  rating: number
  description: string
}

