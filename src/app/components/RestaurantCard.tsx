import { Star, Clock } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
}

export interface Restaurant {
  id: string;
  name: string;
  rating: number;
  waitTime: string;
  image: string;
  category: string;
  menuItems: MenuItem[];
  discount?: string;
}

interface RestaurantCardProps {
  restaurant: Restaurant;
  onAddToCart: (item: MenuItem, restaurant: Restaurant) => void;
}

export function RestaurantCard({ restaurant, onAddToCart }: RestaurantCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-100">
      {/* Imagen del restaurante */}
      <div className="relative h-28 overflow-hidden">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 right-2">
          <Badge className="bg-white text-gray-800 hover:bg-white text-xs">
            {restaurant.category}
          </Badge>
        </div>
        {restaurant.discount && (
          <div className="absolute top-2 left-2">
            <Badge className="bg-orange-500 text-white hover:bg-orange-500 text-xs">
              {restaurant.discount}
            </Badge>
          </div>
        )}
      </div>

      {/* Información del restaurante */}
      <div className="p-3">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h3 className="font-semibold text-base text-gray-900">{restaurant.name}</h3>
          </div>
        </div>

        {/* Calificación y tiempo de espera */}
        <div className="flex items-center gap-3 mb-2">
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-medium text-gray-700">{restaurant.rating}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-gray-500" />
            <span className="text-xs text-gray-600">{restaurant.waitTime}</span>
          </div>
        </div>

        {/* Menú del día */}
        <div className="border-t pt-2">
          <h4 className="text-xs font-semibold text-gray-700 mb-1.5">Menú del día</h4>
          <div className="space-y-1.5">
            {restaurant.menuItems.map((item) => (
              <div key={item.id} className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-gray-800 truncate">{item.name}</p>
                  <p className="text-xs text-gray-500 truncate">{item.description}</p>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <span className="text-xs font-semibold text-gray-900">S/{item.price}</span>
                  <Button
                    size="sm"
                    className="h-6 w-6 p-0 text-xs"
                    onClick={() => onAddToCart(item, restaurant)}
                  >
                    +
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
