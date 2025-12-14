"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Search,
  RefreshCw,
  Package,
  Eye,
  Clock,
  CheckCircle2,
  XCircle,
  Truck,
  ShoppingBag,
  DollarSign,
  Filter,
} from "lucide-react"
import { format } from "date-fns"

interface Order {
  id: string
  order_number: string
  client_id: string | null
  status: string
  items: { name: string; quantity: number; price: number }[]
  subtotal: number
  discount_amount: number
  tax_amount: number
  shipping_amount: number
  total_amount: number
  coupon_code: string | null
  shipping_address: {
    name?: string
    address?: string
    city?: string
    country?: string
    phone?: string
  } | null
  payment_method: string | null
  payment_status: string
  tracking_number: string | null
  created_at: string
  clients?: { name: string; email: string } | null
}

const statusConfig: Record<string, { label: string; color: string; icon: React.ElementType }> = {
  pending: { label: "Pending", color: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30", icon: Clock },
  confirmed: { label: "Confirmed", color: "bg-blue-500/20 text-blue-400 border-blue-500/30", icon: CheckCircle2 },
  processing: { label: "Processing", color: "bg-purple-500/20 text-purple-400 border-purple-500/30", icon: Package },
  shipped: { label: "Shipped", color: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30", icon: Truck },
  delivered: { label: "Delivered", color: "bg-green-500/20 text-green-400 border-green-500/30", icon: CheckCircle2 },
  cancelled: { label: "Cancelled", color: "bg-red-500/20 text-red-400 border-red-500/30", icon: XCircle },
}

export function OrdersManagement() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [isViewOpen, setIsViewOpen] = useState(false)
  const supabase = createClient()

  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    completed: 0,
    revenue: 0,
  })

  useEffect(() => {
    fetchOrders()
  }, [])

  async function fetchOrders() {
    setLoading(true)
    const { data, error } = await supabase
      .from("shop_orders")
      .select("*, clients(name, email)")
      .order("created_at", { ascending: false })

    if (!error && data) {
      setOrders(data)
      calculateStats(data)
    }
    setLoading(false)
  }

  function calculateStats(ordersData: Order[]) {
    const total = ordersData.length
    const pending = ordersData.filter((o) => o.status === "pending").length
    const completed = ordersData.filter((o) => o.status === "delivered").length
    const revenue = ordersData.filter((o) => o.payment_status === "paid").reduce((sum, o) => sum + o.total_amount, 0)
    setStats({ total, pending, completed, revenue })
  }

  async function handleUpdateStatus(id: string, status: string) {
    const updates: Record<string, any> = { status, updated_at: new Date().toISOString() }
    if (status === "shipped") updates.shipped_at = new Date().toISOString()
    if (status === "delivered") updates.delivered_at = new Date().toISOString()
    if (status === "cancelled") updates.cancelled_at = new Date().toISOString()

    await supabase.from("shop_orders").update(updates).eq("id", id)
    fetchOrders()
    if (selectedOrder?.id === id) {
      setSelectedOrder({ ...selectedOrder, status })
    }
  }

  async function handleUpdatePaymentStatus(id: string, paymentStatus: string) {
    await supabase.from("shop_orders").update({ payment_status: paymentStatus }).eq("id", id)
    fetchOrders()
  }

  function openViewOrder(order: Order) {
    setSelectedOrder(order)
    setIsViewOpen(true)
  }

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.order_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.clients?.name?.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Orders</h1>
          <p className="text-gray-400">Manage shop orders and fulfillment</p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={fetchOrders}
          className="border-white/10 text-gray-300 hover:text-white bg-transparent"
        >
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-[#141414] border-white/10">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400">Total Orders</p>
                <p className="text-2xl font-bold text-white">{stats.total}</p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <ShoppingBag className="h-5 w-5 text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-[#141414] border-white/10">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400">Pending</p>
                <p className="text-2xl font-bold text-white">{stats.pending}</p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-yellow-500/20 flex items-center justify-center">
                <Clock className="h-5 w-5 text-yellow-400" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-[#141414] border-white/10">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400">Completed</p>
                <p className="text-2xl font-bold text-white">{stats.completed}</p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                <CheckCircle2 className="h-5 w-5 text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-[#141414] border-white/10">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400">Revenue</p>
                <p className="text-2xl font-bold text-white">AED {stats.revenue.toLocaleString()}</p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-[#C4D600]/20 flex items-center justify-center">
                <DollarSign className="h-5 w-5 text-[#C4D600]" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="bg-[#141414] border-white/10">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search by order number or customer..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white/5 border-white/10 text-white"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px] bg-white/5 border-white/10 text-white">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent className="bg-[#1a1a1a] border-white/10">
                <SelectItem value="all" className="text-white hover:bg-white/10">
                  All Status
                </SelectItem>
                {Object.entries(statusConfig).map(([key, config]) => (
                  <SelectItem key={key} value={key} className="text-white hover:bg-white/10">
                    {config.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card className="bg-[#141414] border-white/10">
        <CardContent className="p-0">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <RefreshCw className="h-6 w-6 animate-spin text-gray-400" />
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-gray-400">
              <ShoppingBag className="h-12 w-12 mb-4 opacity-50" />
              <p>No orders found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left p-4 text-xs font-medium text-gray-400 uppercase">Order</th>
                    <th className="text-left p-4 text-xs font-medium text-gray-400 uppercase">Customer</th>
                    <th className="text-left p-4 text-xs font-medium text-gray-400 uppercase">Items</th>
                    <th className="text-left p-4 text-xs font-medium text-gray-400 uppercase">Total</th>
                    <th className="text-left p-4 text-xs font-medium text-gray-400 uppercase">Status</th>
                    <th className="text-left p-4 text-xs font-medium text-gray-400 uppercase">Payment</th>
                    <th className="text-left p-4 text-xs font-medium text-gray-400 uppercase">Date</th>
                    <th className="text-left p-4 text-xs font-medium text-gray-400 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order) => {
                    const status = statusConfig[order.status] || statusConfig.pending
                    return (
                      <tr key={order.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="p-4">
                          <span className="font-medium text-white">{order.order_number}</span>
                        </td>
                        <td className="p-4">
                          <span className="text-gray-300">
                            {order.clients?.name || order.shipping_address?.name || "Guest"}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className="text-gray-300">{order.items?.length || 0} items</span>
                        </td>
                        <td className="p-4">
                          <span className="font-medium text-[#C4D600]">AED {order.total_amount.toLocaleString()}</span>
                        </td>
                        <td className="p-4">
                          <Badge className={`${status.color} border`}>{status.label}</Badge>
                        </td>
                        <td className="p-4">
                          <Badge
                            className={
                              order.payment_status === "paid"
                                ? "bg-green-500/20 text-green-400"
                                : "bg-yellow-500/20 text-yellow-400"
                            }
                          >
                            {order.payment_status}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <span className="text-sm text-gray-400">
                            {format(new Date(order.created_at), "MMM d, yyyy")}
                          </span>
                        </td>
                        <td className="p-4">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => openViewOrder(order)}
                            className="h-8 w-8 p-0 text-gray-400 hover:text-white"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* View Order Dialog */}
      <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
        <DialogContent className="bg-[#141414] border-white/10 text-white max-w-2xl">
          {selectedOrder && (
            <>
              <DialogHeader>
                <DialogTitle>Order {selectedOrder.order_number}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                {/* Order Items */}
                <Card className="bg-white/5 border-white/10">
                  <CardContent className="p-4">
                    <h4 className="font-medium text-white mb-3">Order Items</h4>
                    {selectedOrder.items?.map((item, idx) => (
                      <div key={idx} className="flex justify-between py-2 border-b border-white/5 last:border-0">
                        <span className="text-gray-300">
                          {item.name} x {item.quantity}
                        </span>
                        <span className="text-white">AED {(item.price * item.quantity).toLocaleString()}</span>
                      </div>
                    ))}
                    <div className="mt-3 pt-3 border-t border-white/10">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Subtotal</span>
                        <span className="text-white">AED {selectedOrder.subtotal.toLocaleString()}</span>
                      </div>
                      {selectedOrder.discount_amount > 0 && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">Discount</span>
                          <span className="text-green-400">-AED {selectedOrder.discount_amount.toLocaleString()}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Shipping</span>
                        <span className="text-white">AED {selectedOrder.shipping_amount.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between font-bold mt-2">
                        <span className="text-white">Total</span>
                        <span className="text-[#C4D600]">AED {selectedOrder.total_amount.toLocaleString()}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Shipping Address */}
                {selectedOrder.shipping_address && (
                  <Card className="bg-white/5 border-white/10">
                    <CardContent className="p-4">
                      <h4 className="font-medium text-white mb-2">Shipping Address</h4>
                      <p className="text-gray-300">{selectedOrder.shipping_address.name}</p>
                      <p className="text-gray-400 text-sm">{selectedOrder.shipping_address.address}</p>
                      <p className="text-gray-400 text-sm">
                        {selectedOrder.shipping_address.city}, {selectedOrder.shipping_address.country}
                      </p>
                      <p className="text-gray-400 text-sm">{selectedOrder.shipping_address.phone}</p>
                    </CardContent>
                  </Card>
                )}

                {/* Update Status */}
                <Card className="bg-white/5 border-white/10">
                  <CardContent className="p-4">
                    <h4 className="font-medium text-white mb-3">Update Status</h4>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(statusConfig).map(([key, config]) => (
                        <Button
                          key={key}
                          size="sm"
                          variant={selectedOrder.status === key ? "default" : "outline"}
                          className={
                            selectedOrder.status === key ? "bg-[#C4D600] text-black" : "border-white/20 text-gray-300"
                          }
                          onClick={() => handleUpdateStatus(selectedOrder.id, key)}
                        >
                          <config.icon className="h-3 w-3 mr-1" />
                          {config.label}
                        </Button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Payment Status */}
                <Card className="bg-white/5 border-white/10">
                  <CardContent className="p-4">
                    <h4 className="font-medium text-white mb-3">Payment Status</h4>
                    <div className="flex gap-2">
                      {["pending", "paid", "refunded"].map((ps) => (
                        <Button
                          key={ps}
                          size="sm"
                          variant={selectedOrder.payment_status === ps ? "default" : "outline"}
                          className={
                            selectedOrder.payment_status === ps
                              ? "bg-[#C4D600] text-black"
                              : "border-white/20 text-gray-300"
                          }
                          onClick={() => handleUpdatePaymentStatus(selectedOrder.id, ps)}
                        >
                          {ps.charAt(0).toUpperCase() + ps.slice(1)}
                        </Button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
