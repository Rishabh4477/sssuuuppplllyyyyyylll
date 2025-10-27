import Image from "next/image"
import { Star, StarHalf, Mail, Phone } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { suppliers } from "@/lib/placeholder-data"

function Rating({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating)
  const halfStar = rating % 1 !== 0
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0)

  return (
    <div className="flex items-center">
      {[...Array(fullStars)].map((_, i) => (
        <Star key={`full-${i}`} className="w-4 h-4 fill-primary text-primary" />
      ))}
      {halfStar && <StarHalf className="w-4 h-4 fill-primary text-primary" />}
      {[...Array(emptyStars)].map((_, i) => (
        <Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />
      ))}
      <span className="ml-2 text-xs text-muted-foreground">{rating.toFixed(1)}</span>
    </div>
  )
}

export default function SuppliersPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <h2 className="text-3xl font-bold tracking-tight">Supplier Management</h2>
      <div className="grid gap-4 md:gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {suppliers.map((supplier) => (
          <Card key={supplier.id} className="flex flex-col">
            <CardHeader className="items-center text-center">
              <Avatar className="w-20 h-20 mb-2">
                <AvatarImage src={supplier.avatarUrl} alt={supplier.name} data-ai-hint={supplier.avatarHint} />
                <AvatarFallback>{supplier.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <CardTitle>{supplier.name}</CardTitle>
              <CardDescription>{supplier.contactPerson}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-medium">Rating</span>
                  <Rating rating={supplier.rating} />
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="font-medium">On-Time Delivery</span>
                  <span className="font-semibold text-primary">{supplier.onTimeDelivery}%</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex gap-2">
              <Button variant="outline" size="sm" className="w-full" asChild>
                <a href={`mailto:${supplier.email}`}>
                  <Mail className="mr-2 h-4 w-4" /> Email
                </a>
              </Button>
              <Button variant="outline" size="sm" className="w-full" asChild>
                 <a href={`tel:${supplier.phone}`}>
                  <Phone className="mr-2 h-4 w-4" /> Call
                </a>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
