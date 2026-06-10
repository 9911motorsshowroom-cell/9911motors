export type VehicleCategory = "available" | "import";

export type FuelType = "petrol" | "diesel" | "hybrid" | "electric" | "lpg";

export type Transmission = "automatic" | "manual" | "cvt" | "dct";

export type SteeringSide = "left" | "right";

export type DriveType = "fwd" | "rwd" | "awd" | "4wd";

export interface VehicleImage {
  id: string;
  vehicle_id: string;
  url: string;
  path: string;
  position: number;
  created_at: string;
}

export interface Vehicle {
  id: string;
  slug: string;
  brand: string;
  model: string;
  trim: string | null;
  price: number;
  currency: "USD" | "MNT";
  year: number;
  mileage: number;
  color: string;
  engine: string;
  horsepower: number;
  transmission: Transmission;
  fuel_type: FuelType;
  steering_side: SteeringSide;
  drive_type: DriveType;
  country_of_origin: string;
  category: VehicleCategory;
  description_en: string;
  description_mn: string;
  is_featured: boolean;
  is_sold: boolean;
  created_at: string;
  updated_at: string;
  images?: VehicleImage[];
  cover_image?: string | null;
}

export interface VehicleFormInput {
  brand: string;
  model: string;
  trim?: string | null;
  price: number;
  currency: "USD" | "MNT";
  year: number;
  mileage: number;
  color: string;
  engine: string;
  horsepower: number;
  transmission: Transmission;
  fuel_type: FuelType;
  steering_side: SteeringSide;
  drive_type: DriveType;
  country_of_origin: string;
  category: VehicleCategory;
  description_en: string;
  description_mn: string;
  is_featured: boolean;
  is_sold: boolean;
}

export interface VehicleFilters {
  q?: string;
  brand?: string;
  model?: string;
  category?: VehicleCategory | "all";
  minPrice?: number;
  maxPrice?: number;
  minYear?: number;
  maxYear?: number;
  minMileage?: number;
  maxMileage?: number;
  fuelType?: FuelType | "all";
  transmission?: Transmission | "all";
  steeringSide?: SteeringSide | "all";
  driveType?: DriveType | "all";
  country?: string;
  status?: "available" | "sold" | "all";
  sort?: SortOption;
  page?: number;
}

export type SortOption =
  | "newest"
  | "oldest"
  | "price_asc"
  | "price_desc"
  | "mileage_asc"
  | "mileage_desc";

export interface VehicleFormState {
  error?: string;
}

export const FUEL_TYPES: FuelType[] = ["petrol", "diesel", "hybrid", "electric", "lpg"];
export const TRANSMISSIONS: Transmission[] = ["automatic", "manual", "cvt", "dct"];
export const STEERING_SIDES: SteeringSide[] = ["left", "right"];
export const DRIVE_TYPES: DriveType[] = ["fwd", "rwd", "awd", "4wd"];
export const VEHICLE_CATEGORIES: VehicleCategory[] = ["available", "import"];
