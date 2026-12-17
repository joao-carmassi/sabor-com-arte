import {
  CakeSlice, Calendar, Car, CreditCard, Fish, Gem, Heart, HeartHandshake, Hotel,
  MapPin, PawPrint, Sparkles, Star, Truck, Users, UtensilsCrossed, Wifi, type LucideIcon,
} from 'lucide-react';

// Icon names the client can type in src/conteudo/inicio/*.json.
const icones: Record<string, LucideIcon> = {
  estrela: Star, talheres: UtensilsCrossed, peixe: Fish, calendario: Calendar,
  carro: Car, wifi: Wifi, pet: PawPrint, entrega: Truck, cartao: CreditCard, pousada: Hotel,
  coracao: Heart, bolo: CakeSlice, joia: Gem, 'aperto-de-maos': HeartHandshake,
  pessoas: Users, brilho: Sparkles, local: MapPin,
};

export const getIcone = (nome: string): LucideIcon => icones[nome] ?? Star;
