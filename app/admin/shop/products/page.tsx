import { AdminLayout } from "@/components/admin/admin-layout"
import { ProductsManagement } from "@/components/admin/shop/products-management"

export default function ProductsPage() {
  return (
    <AdminLayout>
      <ProductsManagement />
    </AdminLayout>
  )
}
