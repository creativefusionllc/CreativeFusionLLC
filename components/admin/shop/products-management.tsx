"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import {
  Search,
  Plus,
  RefreshCw,
  Package,
  Edit,
  Trash2,
  Eye,
  Star,
  ShoppingBag,
  DollarSign,
  Archive,
  ImageIcon,
  Upload,
  X,
} from "lucide-react"

interface Product {
  id: string
  name: string
  slug: string
  description: string | null
  short_description: string | null
  sku: string | null
  price: number
  compare_at_price: number | null
  cost_price: number | null
  category_id: string | null
  images: string[]
  stock_quantity: number
  low_stock_threshold: number
  is_active: boolean
  is_featured: boolean
  is_digital: boolean
  tags: string[] | null
  created_at: string
}

interface Category {
  id: string
  name: string
  slug: string
}

export function ProductsManagement() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const supabase = createClient()

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    short_description: "",
    sku: "",
    price: 0,
    compare_at_price: 0,
    cost_price: 0,
    category_id: "",
    stock_quantity: 0,
    low_stock_threshold: 5,
    is_active: true,
    is_featured: false,
    is_digital: false,
    tags: "",
  })

  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    lowStock: 0,
    totalValue: 0,
  })

  const [uploadedImages, setUploadedImages] = useState<string[]>([])
  const [uploadingImages, setUploadingImages] = useState(false)

  useEffect(() => {
    fetchProducts()
    fetchCategories()
  }, [])

  async function fetchProducts() {
    setLoading(true)
    const { data, error } = await supabase.from("shop_products").select("*").order("created_at", { ascending: false })

    if (!error && data) {
      setProducts(data)
      calculateStats(data)
    }
    setLoading(false)
  }

  async function fetchCategories() {
    const { data } = await supabase.from("shop_categories").select("id, name, slug").eq("is_active", true)
    if (data) setCategories(data)
  }

  function calculateStats(productsData: Product[]) {
    const total = productsData.length
    const active = productsData.filter((p) => p.is_active).length
    const lowStock = productsData.filter((p) => p.stock_quantity <= p.low_stock_threshold && !p.is_digital).length
    const totalValue = productsData.reduce((sum, p) => sum + p.price * p.stock_quantity, 0)
    setStats({ total, active, lowStock, totalValue })
  }

  function generateSlug(name: string) {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files
    if (!files || uploadedImages.length >= 5) return

    setUploadingImages(true)
    const newImages: string[] = []

    for (let i = 0; i < Math.min(files.length, 5 - uploadedImages.length); i++) {
      const file = files[i]
      const fileExt = file.name.split(".").pop()
      const fileName = `${Math.random()}.${fileExt}`
      const filePath = `products/${fileName}`

      const { error: uploadError, data } = await supabase.storage.from("product-images").upload(filePath, file)

      if (!uploadError && data) {
        const {
          data: { publicUrl },
        } = supabase.storage.from("product-images").getPublicUrl(filePath)
        newImages.push(publicUrl)
      }
    }

    setUploadedImages([...uploadedImages, ...newImages])
    setUploadingImages(false)
  }

  function removeImage(index: number) {
    setUploadedImages(uploadedImages.filter((_, i) => i !== index))
  }

  async function handleSaveProduct() {
    const productData = {
      ...formData,
      slug: formData.slug || generateSlug(formData.name),
      tags: formData.tags ? formData.tags.split(",").map((t) => t.trim()) : [],
      category_id: formData.category_id || null,
      compare_at_price: formData.compare_at_price || null,
      cost_price: formData.cost_price || null,
      images: uploadedImages.length > 0 ? uploadedImages : [],
    }

    if (editingProduct) {
      const { error } = await supabase
        .from("shop_products")
        .update({ ...productData, updated_at: new Date().toISOString() })
        .eq("id", editingProduct.id)
      if (!error) {
        setIsAddOpen(false)
        setEditingProduct(null)
        resetForm()
        fetchProducts()
      }
    } else {
      const { error } = await supabase.from("shop_products").insert(productData)
      if (!error) {
        setIsAddOpen(false)
        resetForm()
        fetchProducts()
      }
    }
  }

  async function handleDeleteProduct(id: string) {
    if (!confirm("Are you sure you want to delete this product?")) return
    await supabase.from("shop_products").delete().eq("id", id)
    fetchProducts()
  }

  async function handleToggleActive(id: string, isActive: boolean) {
    await supabase.from("shop_products").update({ is_active: !isActive }).eq("id", id)
    fetchProducts()
  }

  async function handleToggleFeatured(id: string, isFeatured: boolean) {
    await supabase.from("shop_products").update({ is_featured: !isFeatured }).eq("id", id)
    fetchProducts()
  }

  function openEditProduct(product: Product) {
    setEditingProduct(product)
    setUploadedImages(Array.isArray(product.images) ? product.images : [])
    setFormData({
      name: product.name,
      slug: product.slug,
      description: product.description || "",
      short_description: product.short_description || "",
      sku: product.sku || "",
      price: product.price,
      compare_at_price: product.compare_at_price || 0,
      cost_price: product.cost_price || 0,
      category_id: product.category_id || "",
      stock_quantity: product.stock_quantity,
      low_stock_threshold: product.low_stock_threshold,
      is_active: product.is_active,
      is_featured: product.is_featured,
      is_digital: product.is_digital,
      tags: product.tags?.join(", ") || "",
    })
    setIsAddOpen(true)
  }

  function resetForm() {
    setFormData({
      name: "",
      slug: "",
      description: "",
      short_description: "",
      sku: "",
      price: 0,
      compare_at_price: 0,
      cost_price: 0,
      category_id: "",
      stock_quantity: 0,
      low_stock_threshold: 5,
      is_active: true,
      is_featured: false,
      is_digital: false,
      tags: "",
    })
    setEditingProduct(null)
    setUploadedImages([])
  }

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku?.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Products</h1>
          <p className="text-gray-400">Manage your shop products and inventory</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={fetchProducts}
            className="border-white/10 text-gray-300 hover:text-white bg-transparent"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Dialog
            open={isAddOpen}
            onOpenChange={(open) => {
              setIsAddOpen(open)
              if (!open) resetForm()
            }}
          >
            <DialogTrigger asChild>
              <Button className="bg-[#C4D600] text-black hover:bg-[#C4D600]/90">
                <Plus className="h-4 w-4 mr-2" />
                Add Product
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-[#141414] border-white/10 text-white max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editingProduct ? "Edit Product" : "Add New Product"}</DialogTitle>
                <DialogDescription className="text-gray-400">
                  {editingProduct ? "Update product details" : "Add a new product to your shop"}
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-6 py-4">
                <div className="space-y-3">
                  <Label>Product Images (Up to 5 images)</Label>
                  <div className="grid grid-cols-5 gap-3">
                    {uploadedImages.map((img, idx) => (
                      <div
                        key={idx}
                        className="relative aspect-square rounded-lg overflow-hidden border border-white/10"
                      >
                        <img
                          src={img || "/placeholder.svg"}
                          alt={`Product ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                        <button
                          onClick={() => removeImage(idx)}
                          className="absolute top-1 right-1 bg-red-500 rounded-full p-1 hover:bg-red-600"
                        >
                          <X className="h-3 w-3 text-white" />
                        </button>
                        {idx === 0 && (
                          <Badge className="absolute bottom-1 left-1 bg-[#C4D600] text-black text-xs">Primary</Badge>
                        )}
                      </div>
                    ))}
                    {uploadedImages.length < 5 && (
                      <label className="aspect-square rounded-lg border-2 border-dashed border-white/20 hover:border-[#C4D600] flex flex-col items-center justify-center cursor-pointer transition-colors">
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={handleImageUpload}
                          disabled={uploadingImages}
                          className="hidden"
                        />
                        {uploadingImages ? (
                          <RefreshCw className="h-6 w-6 text-gray-400 animate-spin" />
                        ) : (
                          <>
                            <Upload className="h-6 w-6 text-gray-400 mb-1" />
                            <span className="text-xs text-gray-400">Upload</span>
                          </>
                        )}
                      </label>
                    )}
                  </div>
                  <p className="text-xs text-gray-500">
                    {uploadedImages.length}/5 images uploaded. First image will be the primary product image.
                  </p>
                </div>

                {/* Basic Information */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Product Name *</Label>
                    <Input
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="bg-white/5 border-white/10 text-white"
                      placeholder="Enter product name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>SKU</Label>
                    <Input
                      value={formData.sku}
                      onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                      className="bg-white/5 border-white/10 text-white"
                      placeholder="Product SKU code"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Slug (URL-friendly name)</Label>
                  <Input
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    className="bg-white/5 border-white/10 text-white"
                    placeholder="Auto-generated from product name"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Short Description</Label>
                  <Input
                    value={formData.short_description}
                    onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
                    className="bg-white/5 border-white/10 text-white"
                    placeholder="Brief product description for listings"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Full Description</Label>
                  <Textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="bg-white/5 border-white/10 text-white"
                    rows={5}
                    placeholder="Detailed product description, features, specifications..."
                  />
                </div>

                {/* Pricing */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Price (AED) *</Label>
                    <Input
                      type="number"
                      step="0.01"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                      className="bg-white/5 border-white/10 text-white"
                      placeholder="0.00"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Compare at Price (Original)</Label>
                    <Input
                      type="number"
                      step="0.01"
                      value={formData.compare_at_price}
                      onChange={(e) => setFormData({ ...formData, compare_at_price: Number(e.target.value) })}
                      className="bg-white/5 border-white/10 text-white"
                      placeholder="0.00"
                    />
                    <p className="text-xs text-gray-500">Shows discount percentage</p>
                  </div>
                  <div className="space-y-2">
                    <Label>Cost Price (Internal)</Label>
                    <Input
                      type="number"
                      step="0.01"
                      value={formData.cost_price}
                      onChange={(e) => setFormData({ ...formData, cost_price: Number(e.target.value) })}
                      className="bg-white/5 border-white/10 text-white"
                      placeholder="0.00"
                    />
                    <p className="text-xs text-gray-500">For profit calculations</p>
                  </div>
                </div>

                {/* Category & Tags */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Category</Label>
                    <Select
                      value={formData.category_id}
                      onValueChange={(v) => setFormData({ ...formData, category_id: v })}
                    >
                      <SelectTrigger className="bg-white/5 border-white/10 text-white">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#1a1a1a] border-white/10">
                        {categories.map((cat) => (
                          <SelectItem key={cat.id} value={cat.id} className="text-white hover:bg-white/10">
                            {cat.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Tags (comma separated)</Label>
                    <Input
                      value={formData.tags}
                      onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                      className="bg-white/5 border-white/10 text-white"
                      placeholder="tag1, tag2, tag3"
                    />
                  </div>
                </div>

                {/* Inventory */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Stock Quantity</Label>
                    <Input
                      type="number"
                      value={formData.stock_quantity}
                      onChange={(e) => setFormData({ ...formData, stock_quantity: Number(e.target.value) })}
                      className="bg-white/5 border-white/10 text-white"
                      placeholder="0"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Low Stock Threshold</Label>
                    <Input
                      type="number"
                      value={formData.low_stock_threshold}
                      onChange={(e) => setFormData({ ...formData, low_stock_threshold: Number(e.target.value) })}
                      className="bg-white/5 border-white/10 text-white"
                      placeholder="5"
                    />
                    <p className="text-xs text-gray-500">Alert when stock falls below this number</p>
                  </div>
                </div>

                {/* Product Options */}
                <div className="flex flex-wrap gap-6">
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={formData.is_active}
                      onCheckedChange={(v) => setFormData({ ...formData, is_active: v })}
                    />
                    <Label>Active (Visible in store)</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={formData.is_featured}
                      onCheckedChange={(v) => setFormData({ ...formData, is_featured: v })}
                    />
                    <Label>Featured Product</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={formData.is_digital}
                      onCheckedChange={(v) => setFormData({ ...formData, is_digital: v })}
                    />
                    <Label>Digital Product (No shipping)</Label>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsAddOpen(false)
                    resetForm()
                  }}
                  className="border-white/10 text-gray-300"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSaveProduct}
                  disabled={!formData.name || !formData.price || uploadedImages.length === 0}
                  className="bg-[#C4D600] text-black hover:bg-[#C4D600]/90"
                >
                  {editingProduct ? "Save Changes" : "Add Product"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-[#141414] border-white/10">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400">Total Products</p>
                <p className="text-2xl font-bold text-white">{stats.total}</p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <Package className="h-5 w-5 text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-[#141414] border-white/10">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400">Active</p>
                <p className="text-2xl font-bold text-white">{stats.active}</p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                <ShoppingBag className="h-5 w-5 text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-[#141414] border-white/10">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400">Low Stock</p>
                <p className="text-2xl font-bold text-white">{stats.lowStock}</p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-orange-500/20 flex items-center justify-center">
                <Archive className="h-5 w-5 text-orange-400" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-[#141414] border-white/10">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400">Inventory Value</p>
                <p className="text-2xl font-bold text-white">AED {stats.totalValue.toLocaleString()}</p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-[#C4D600]/20 flex items-center justify-center">
                <DollarSign className="h-5 w-5 text-[#C4D600]" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card className="bg-[#141414] border-white/10">
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search products by name or SKU..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-white/5 border-white/10 text-white"
            />
          </div>
        </CardContent>
      </Card>

      {/* Products Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {loading ? (
          <div className="col-span-full flex items-center justify-center py-12">
            <RefreshCw className="h-6 w-6 animate-spin text-gray-400" />
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="col-span-full flex flex-col items-center justify-center py-12 text-gray-400">
            <Package className="h-12 w-12 mb-4 opacity-50" />
            <p>No products found</p>
            <Button variant="link" onClick={() => setIsAddOpen(true)} className="text-[#C4D600] mt-2">
              Add your first product
            </Button>
          </div>
        ) : (
          filteredProducts.map((product) => (
            <Card
              key={product.id}
              className={`bg-[#141414] border-white/10 overflow-hidden ${!product.is_active ? "opacity-60" : ""}`}
            >
              <div className="aspect-square bg-white/5 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <ImageIcon className="h-12 w-12 text-gray-600" />
                </div>
                {product.is_featured && (
                  <Badge className="absolute top-2 left-2 bg-[#C4D600] text-black">
                    <Star className="h-3 w-3 mr-1" />
                    Featured
                  </Badge>
                )}
                {product.compare_at_price && product.compare_at_price > product.price && (
                  <Badge className="absolute top-2 right-2 bg-red-500 text-white">
                    {Math.round(((product.compare_at_price - product.price) / product.compare_at_price) * 100)}% OFF
                  </Badge>
                )}
              </div>
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-white truncate">{product.name}</h3>
                    {product.sku && <p className="text-xs text-gray-500">SKU: {product.sku}</p>}
                  </div>
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-lg font-bold text-[#C4D600]">AED {product.price.toLocaleString()}</span>
                  {product.compare_at_price && product.compare_at_price > product.price && (
                    <span className="text-sm text-gray-500 line-through">
                      AED {product.compare_at_price.toLocaleString()}
                    </span>
                  )}
                </div>
                <div className="mt-2 flex items-center gap-2">
                  {!product.is_digital && (
                    <Badge
                      className={
                        product.stock_quantity <= product.low_stock_threshold
                          ? "bg-red-500/20 text-red-400"
                          : "bg-green-500/20 text-green-400"
                      }
                    >
                      {product.stock_quantity} in stock
                    </Badge>
                  )}
                  {product.is_digital && <Badge className="bg-purple-500/20 text-purple-400">Digital</Badge>}
                </div>
                <div className="mt-4 flex items-center gap-1">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => openEditProduct(product)}
                    className="h-8 w-8 p-0 text-gray-400 hover:text-white"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleToggleFeatured(product.id, product.is_featured)}
                    className={`h-8 w-8 p-0 ${product.is_featured ? "text-[#C4D600]" : "text-gray-400 hover:text-[#C4D600]"}`}
                  >
                    <Star className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleToggleActive(product.id, product.is_active)}
                    className={`h-8 w-8 p-0 ${product.is_active ? "text-green-400" : "text-gray-400"}`}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDeleteProduct(product.id)}
                    className="h-8 w-8 p-0 text-gray-400 hover:text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
