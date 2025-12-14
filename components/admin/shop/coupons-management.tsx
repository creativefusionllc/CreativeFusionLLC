"use client"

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
import { Switch } from "@/components/ui/switch"
import { Plus, RefreshCw, Tag, Trash2, Percent, DollarSign, Calendar, Users } from "lucide-react"
import { format } from "date-fns"

interface Coupon {
  id: string
  code: string
  description: string | null
  discount_type: string
  discount_value: number
  min_order_amount: number
  max_uses: number | null
  uses_count: number
  valid_from: string
  valid_until: string | null
  is_active: boolean
  created_at: string
}

export function CouponsManagement() {
  const [coupons, setCoupons] = useState<Coupon[]>([])
  const [loading, setLoading] = useState(true)
  const [isAddOpen, setIsAddOpen] = useState(false)
  const supabase = createClient()

  const [formData, setFormData] = useState({
    code: "",
    description: "",
    discount_type: "percentage",
    discount_value: 10,
    min_order_amount: 0,
    max_uses: 0,
    valid_until: "",
    is_active: true,
  })

  useEffect(() => {
    fetchCoupons()
  }, [])

  async function fetchCoupons() {
    setLoading(true)
    const { data, error } = await supabase.from("shop_coupons").select("*").order("created_at", { ascending: false })
    if (!error && data) setCoupons(data)
    setLoading(false)
  }

  async function handleAddCoupon() {
    const { error } = await supabase.from("shop_coupons").insert({
      ...formData,
      code: formData.code.toUpperCase(),
      max_uses: formData.max_uses || null,
      valid_until: formData.valid_until || null,
    })
    if (!error) {
      setIsAddOpen(false)
      resetForm()
      fetchCoupons()
    }
  }

  async function handleToggleActive(id: string, isActive: boolean) {
    await supabase.from("shop_coupons").update({ is_active: !isActive }).eq("id", id)
    fetchCoupons()
  }

  async function handleDeleteCoupon(id: string) {
    if (!confirm("Delete this coupon?")) return
    await supabase.from("shop_coupons").delete().eq("id", id)
    fetchCoupons()
  }

  function resetForm() {
    setFormData({
      code: "",
      description: "",
      discount_type: "percentage",
      discount_value: 10,
      min_order_amount: 0,
      max_uses: 0,
      valid_until: "",
      is_active: true,
    })
  }

  function generateCode() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
    let code = ""
    for (let i = 0; i < 8; i++) code += chars.charAt(Math.floor(Math.random() * chars.length))
    setFormData({ ...formData, code })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Coupons</h1>
          <p className="text-gray-400">Create and manage discount coupons</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={fetchCoupons}
            className="border-white/10 text-gray-300 hover:text-white bg-transparent"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger asChild>
              <Button className="bg-[#C4D600] text-black hover:bg-[#C4D600]/90">
                <Plus className="h-4 w-4 mr-2" />
                Add Coupon
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-[#141414] border-white/10 text-white">
              <DialogHeader>
                <DialogTitle>Create Coupon</DialogTitle>
                <DialogDescription className="text-gray-400">Create a new discount coupon</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label>Coupon Code *</Label>
                  <div className="flex gap-2">
                    <Input
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                      className="bg-white/5 border-white/10 text-white uppercase"
                      placeholder="SAVE20"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={generateCode}
                      className="border-white/10 text-gray-300 bg-transparent"
                    >
                      Generate
                    </Button>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Input
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="bg-white/5 border-white/10 text-white"
                    placeholder="20% off on all products"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Discount Type</Label>
                    <Select
                      value={formData.discount_type}
                      onValueChange={(v) => setFormData({ ...formData, discount_type: v })}
                    >
                      <SelectTrigger className="bg-white/5 border-white/10 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-[#1a1a1a] border-white/10">
                        <SelectItem value="percentage" className="text-white hover:bg-white/10">
                          Percentage
                        </SelectItem>
                        <SelectItem value="fixed" className="text-white hover:bg-white/10">
                          Fixed Amount
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Discount Value *</Label>
                    <Input
                      type="number"
                      value={formData.discount_value}
                      onChange={(e) => setFormData({ ...formData, discount_value: Number(e.target.value) })}
                      className="bg-white/5 border-white/10 text-white"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Min. Order (AED)</Label>
                    <Input
                      type="number"
                      value={formData.min_order_amount}
                      onChange={(e) => setFormData({ ...formData, min_order_amount: Number(e.target.value) })}
                      className="bg-white/5 border-white/10 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Max Uses (0 = unlimited)</Label>
                    <Input
                      type="number"
                      value={formData.max_uses}
                      onChange={(e) => setFormData({ ...formData, max_uses: Number(e.target.value) })}
                      className="bg-white/5 border-white/10 text-white"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Valid Until (optional)</Label>
                  <Input
                    type="date"
                    value={formData.valid_until}
                    onChange={(e) => setFormData({ ...formData, valid_until: e.target.value })}
                    className="bg-white/5 border-white/10 text-white"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Switch
                    checked={formData.is_active}
                    onCheckedChange={(v) => setFormData({ ...formData, is_active: v })}
                  />
                  <Label>Active</Label>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddOpen(false)} className="border-white/10 text-gray-300">
                  Cancel
                </Button>
                <Button
                  onClick={handleAddCoupon}
                  disabled={!formData.code || !formData.discount_value}
                  className="bg-[#C4D600] text-black hover:bg-[#C4D600]/90"
                >
                  Create Coupon
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Coupons Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          <div className="col-span-full flex items-center justify-center py-12">
            <RefreshCw className="h-6 w-6 animate-spin text-gray-400" />
          </div>
        ) : coupons.length === 0 ? (
          <div className="col-span-full flex flex-col items-center justify-center py-12 text-gray-400">
            <Tag className="h-12 w-12 mb-4 opacity-50" />
            <p>No coupons yet</p>
            <Button variant="link" onClick={() => setIsAddOpen(true)} className="text-[#C4D600] mt-2">
              Create your first coupon
            </Button>
          </div>
        ) : (
          coupons.map((coupon) => {
            const isExpired = coupon.valid_until && new Date(coupon.valid_until) < new Date()
            const isMaxedOut = coupon.max_uses && coupon.uses_count >= coupon.max_uses

            return (
              <Card
                key={coupon.id}
                className={`bg-[#141414] border-white/10 ${!coupon.is_active || isExpired || isMaxedOut ? "opacity-60" : ""}`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-[#C4D600] text-lg">{coupon.code}</span>
                        {!coupon.is_active && <Badge className="bg-gray-500/20 text-gray-400">Inactive</Badge>}
                        {isExpired && <Badge className="bg-red-500/20 text-red-400">Expired</Badge>}
                        {isMaxedOut && <Badge className="bg-orange-500/20 text-orange-400">Maxed Out</Badge>}
                      </div>
                      {coupon.description && <p className="text-sm text-gray-400 mt-1">{coupon.description}</p>}
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleDeleteCoupon(coupon.id)}
                      className="h-8 w-8 p-0 text-gray-400 hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="mt-4 flex items-center gap-4">
                    <div className="flex items-center gap-2 text-white">
                      {coupon.discount_type === "percentage" ? (
                        <Percent className="h-4 w-4 text-[#C4D600]" />
                      ) : (
                        <DollarSign className="h-4 w-4 text-[#C4D600]" />
                      )}
                      <span className="font-bold">
                        {coupon.discount_type === "percentage"
                          ? `${coupon.discount_value}%`
                          : `AED ${coupon.discount_value}`}
                      </span>
                    </div>
                    {coupon.min_order_amount > 0 && (
                      <span className="text-sm text-gray-400">Min: AED {coupon.min_order_amount}</span>
                    )}
                  </div>

                  <div className="mt-3 flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1 text-gray-400">
                      <Users className="h-3 w-3" />
                      {coupon.uses_count} / {coupon.max_uses || "∞"} uses
                    </div>
                    {coupon.valid_until && (
                      <div className="flex items-center gap-1 text-gray-400">
                        <Calendar className="h-3 w-3" />
                        Until {format(new Date(coupon.valid_until), "MMM d, yyyy")}
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={coupon.is_active}
                        onCheckedChange={() => handleToggleActive(coupon.id, coupon.is_active)}
                      />
                      <span className="text-sm text-gray-400">{coupon.is_active ? "Active" : "Inactive"}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })
        )}
      </div>
    </div>
  )
}
