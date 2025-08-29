import { Order, OrderStatus, Role } from "@prisma/client";
import {
  Order,
  OrderItem,
  MenuItem,
  Customer,
  pharmacy,
  Deliveryman,
  VerificationLog,
} from "@prisma/client";
export type OrderWithDetails = Order & {
  customer: {
    user: {
      firstName: string;
      lastName: string;
    };
    phone: string;
  };
  pharmacy: {
    name: string;
    address: string;
    phone: string;
  };
  deliveryman?: {
    user: {
      firstName: string;
      lastName: string;
    };
  };
  items: Array<{
    id: string;
    quantity: number;
    price: number;
    specialInstructions?: string;
    menuItem: {
      name: string;
    };
  }>;
};

export type UserSession = {
  user?: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    role: Role;
    profile: any;
  };
};

export type MenuItem = {
  id: string;
  name: string;
  description?: string;
  price: number;
  imageUrl?: string;
  pharmacyId: string;
};

export type CreateOrderInput = {
  pharmacyId: string;
  items: Array<{
    menuItemId: string;
    quantity: number;
    specialInstructions?: string;
  }>;
};

export type OrderWithItems = Order & {
  items: (OrderItem & {
    menuItem: MenuItem;
  })[];
  customer: Customer;
  pharmacy: Pharmacy;
  deliveryman: Deliveryman | null;
  verificationLogs: VerificationLog[];
};
