"use client"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { inventoryItems } from "@/lib/placeholder-data"
import { InventoryItem, InventoryStatus } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"

const statusVariant: { [key in InventoryStatus]: "outline" | "secondary" | "destructive" } = {
  "In Stock": "outline",
  "Low Stock": "secondary",
  "Out of Stock": "destructive",
}

export default function InventoryPage() {
  const { toast } = useToast()

  const handleReorder = (item: InventoryItem) => {
    console.log("Reordering item:", item.productName)
    toast({
      title: "Reorder Placed",
      description: `A reorder request for "${item.productName}" has been placed.`,
    })
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <h2 className="text-3xl font-bold tracking-tight">Inventory Management</h2>
      <Card>
        <CardHeader>
          <CardTitle>Stock Overview</CardTitle>
          <CardDescription>Monitor and manage your product inventory.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Location</TableHead>
                <TableHead className="text-right">Quantity</TableHead>
                <TableHead className="text-right">Reorder Level</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inventoryItems.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.productName}</TableCell>
                  <TableCell>{item.sku}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariant[item.status]}>{item.status}</Badge>
                  </TableCell>
                  <TableCell>{item.location}</TableCell>
                  <TableCell className="text-right">{item.quantity}</TableCell>
                  <TableCell className="text-right">{item.reorderLevel}</TableCell>
                  <TableCell className="text-right">
                    {(item.status === "Low Stock" || item.status === "Out of Stock") && (
                      <Button variant="outline" size="sm" onClick={() => handleReorder(item)}>
                        Reorder
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
