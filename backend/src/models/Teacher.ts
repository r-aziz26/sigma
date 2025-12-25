export interface Teacher {
  id?: number
  name: string
  fatherName: string
  birthDate: string
  address: string
  subject: string
  instagram?: string
  whatsapp?: string
  quotes?: string
  photo?: string
  notes?: string     // <--- tambahan baru
  createdAt?: string
}
