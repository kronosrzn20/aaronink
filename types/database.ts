// types/database.ts
// Tipos de TypeScript para la base de datos

export interface Category {
  id: number;
  slug: string;
  title: string;
  subtitle: string | null;
  description: string | null;
  cover_image_path: string | null;
  price: number | null;
  badge_label: string | null;
  order_index: number;
  is_visible: boolean;
  created_at: string;
  updated_at: string;
}

export interface Design {
  id: number;
  code: string;
  title: string;
  description: string | null;
  image_path: string;
  category_id: number;
  price: number;
  in_stock: boolean;
  order_index?: number;
  notes?: string | null;
  created_at: string;
  updated_at: string;
}

export interface Order {
  id: number;
  order_number: string;
  client_name: string;
  client_phone: string;
  client_email?: string;
  delivery_mode: 'tren' | 'shalom';
  delivery_agency: string | null;
  client_notes: string | null;
  receipt_image_path: string | null;
  total_amount: number;
  paid_in_advance: boolean; // Nuevo campo
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  created_at: string;
  updated_at: string;
}

export interface OrderDesign {
  id: number;
  order_id: number;
  design_id: number;
  quantity: number;
  price_at_purchase: number;
}

export interface Setting {
  key: string;
  value: string;
  type: 'text' | 'number' | 'boolean' | 'json';
  updated_at: string;
}

export interface AdminUser {
  id: number;
  email: string;
  password_hash: string;
  name: string;
  role: string;
  created_at: string;
}

// Tipos extendidos para queries con joins
export interface DesignWithCategory extends Design {
  category_title: string;
  category_slug: string;
}

export interface OrderWithDesigns extends Order {
  designs: Design[];
}

// Tipos para forms
export interface CategoryFormData {
  slug: string;
  title: string;
  subtitle?: string;
  description?: string;
  price?: number;
  badge_label?: string;
  is_visible: boolean;
}

export interface DesignFormData {
  code: string;
  title: string;
  category_id: number;
  in_stock: boolean;
  notes?: string;
}

export interface OrderFormData {
  client_name: string;
  client_phone: string;
  delivery_mode: 'tren' | 'shalom';
  delivery_agency?: string;
  client_notes?: string;
  design_ids: number[];
}

// Tipos para estadísticas del dashboard
export interface DashboardStats {
  total_orders: number;
  pending_orders: number;
  total_designs: number;
  out_of_stock: number;
  total_categories: number;
  orders_this_week: number;
  orders_this_month: number;
}
