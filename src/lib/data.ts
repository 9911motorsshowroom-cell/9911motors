import { createClient } from "@/lib/supabase/server";
import { mockVehicles, getMockVehicleBySlug } from "@/lib/mock-data";
import type { Vehicle, VehicleFilters } from "@/lib/types";

export const PAGE_SIZE = 12;

export function isSupabaseConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

function withCoverImage(vehicle: Vehicle): Vehicle {
  const sorted = [...(vehicle.images ?? [])].sort((a, b) => a.position - b.position);
  return { ...vehicle, images: sorted, cover_image: sorted[0]?.url ?? null };
}

function applySort<T extends Vehicle>(vehicles: T[], sort?: VehicleFilters["sort"]): T[] {
  const list = [...vehicles];
  switch (sort) {
    case "oldest":
      return list.sort((a, b) => a.created_at.localeCompare(b.created_at));
    case "price_asc":
      return list.sort((a, b) => a.price - b.price);
    case "price_desc":
      return list.sort((a, b) => b.price - a.price);
    case "mileage_asc":
      return list.sort((a, b) => a.mileage - b.mileage);
    case "mileage_desc":
      return list.sort((a, b) => b.mileage - a.mileage);
    case "newest":
    default:
      return list.sort((a, b) => b.created_at.localeCompare(a.created_at));
  }
}

function matchesFilters(v: Vehicle, filters: VehicleFilters) {
  if (filters.q) {
    const q = filters.q.toLowerCase();
    if (!`${v.brand} ${v.model} ${v.trim ?? ""}`.toLowerCase().includes(q)) return false;
  }
  if (filters.brand && v.brand !== filters.brand) return false;
  if (filters.model && !v.model.toLowerCase().includes(filters.model.toLowerCase())) return false;
  if (filters.category && filters.category !== "all" && v.category !== filters.category)
    return false;
  if (filters.minPrice != null && v.price < filters.minPrice) return false;
  if (filters.maxPrice != null && v.price > filters.maxPrice) return false;
  if (filters.minYear != null && v.year < filters.minYear) return false;
  if (filters.maxYear != null && v.year > filters.maxYear) return false;
  if (filters.minMileage != null && v.mileage < filters.minMileage) return false;
  if (filters.maxMileage != null && v.mileage > filters.maxMileage) return false;
  if (filters.fuelType && filters.fuelType !== "all" && v.fuel_type !== filters.fuelType)
    return false;
  if (
    filters.transmission &&
    filters.transmission !== "all" &&
    v.transmission !== filters.transmission
  )
    return false;
  if (
    filters.steeringSide &&
    filters.steeringSide !== "all" &&
    v.steering_side !== filters.steeringSide
  )
    return false;
  if (filters.driveType && filters.driveType !== "all" && v.drive_type !== filters.driveType)
    return false;
  if (filters.country && v.country_of_origin !== filters.country) return false;
  if (filters.status === "available" && v.is_sold) return false;
  if (filters.status === "sold" && !v.is_sold) return false;
  return true;
}

export async function getVehicles(
  filters: VehicleFilters = {}
): Promise<{ vehicles: Vehicle[]; total: number }> {
  const page = filters.page ?? 1;

  if (!isSupabaseConfigured()) {
    const filtered = mockVehicles.filter((v) => matchesFilters(v, filters));
    const sorted = applySort(filtered, filters.sort).map(withCoverImage);
    const start = (page - 1) * PAGE_SIZE;
    return { vehicles: sorted.slice(start, start + PAGE_SIZE), total: sorted.length };
  }

  const supabase = await createClient();
  let query = supabase
    .from("vehicles")
    .select("*, images:vehicle_images(*)", { count: "exact" });

  if (filters.q) {
    query = query.or(`brand.ilike.%${filters.q}%,model.ilike.%${filters.q}%`);
  }
  if (filters.brand) query = query.eq("brand", filters.brand);
  if (filters.model) query = query.ilike("model", `%${filters.model}%`);
  if (filters.category && filters.category !== "all") query = query.eq("category", filters.category);
  if (filters.minPrice != null) query = query.gte("price", filters.minPrice);
  if (filters.maxPrice != null) query = query.lte("price", filters.maxPrice);
  if (filters.minYear != null) query = query.gte("year", filters.minYear);
  if (filters.maxYear != null) query = query.lte("year", filters.maxYear);
  if (filters.minMileage != null) query = query.gte("mileage", filters.minMileage);
  if (filters.maxMileage != null) query = query.lte("mileage", filters.maxMileage);
  if (filters.fuelType && filters.fuelType !== "all") query = query.eq("fuel_type", filters.fuelType);
  if (filters.transmission && filters.transmission !== "all")
    query = query.eq("transmission", filters.transmission);
  if (filters.steeringSide && filters.steeringSide !== "all")
    query = query.eq("steering_side", filters.steeringSide);
  if (filters.driveType && filters.driveType !== "all") query = query.eq("drive_type", filters.driveType);
  if (filters.country) query = query.eq("country_of_origin", filters.country);
  if (filters.status === "available") query = query.eq("is_sold", false);
  if (filters.status === "sold") query = query.eq("is_sold", true);

  switch (filters.sort) {
    case "oldest":
      query = query.order("created_at", { ascending: true });
      break;
    case "price_asc":
      query = query.order("price", { ascending: true });
      break;
    case "price_desc":
      query = query.order("price", { ascending: false });
      break;
    case "mileage_asc":
      query = query.order("mileage", { ascending: true });
      break;
    case "mileage_desc":
      query = query.order("mileage", { ascending: false });
      break;
    case "newest":
    default:
      query = query.order("created_at", { ascending: false });
      break;
  }

  const start = (page - 1) * PAGE_SIZE;
  query = query.range(start, start + PAGE_SIZE - 1);

  const { data, error, count } = await query;
  if (error) {
    console.error("getVehicles error", error);
    return { vehicles: [], total: 0 };
  }

  return {
    vehicles: (data as unknown as Vehicle[]).map(withCoverImage),
    total: count ?? 0,
  };
}

export async function getVehicleBySlug(slug: string): Promise<Vehicle | null> {
  if (!isSupabaseConfigured()) {
    const vehicle = getMockVehicleBySlug(slug);
    return vehicle ? withCoverImage(vehicle) : null;
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("vehicles")
    .select("*, images:vehicle_images(*)")
    .eq("slug", slug)
    .maybeSingle();

  if (error || !data) return null;
  return withCoverImage(data as unknown as Vehicle);
}

export async function getFeaturedVehicles(limit = 6): Promise<Vehicle[]> {
  const { vehicles } = await getVehicles({ sort: "newest", page: 1 });
  const featured = vehicles.filter((v) => v.is_featured);
  if (featured.length >= limit) return featured.slice(0, limit);

  if (!isSupabaseConfigured()) {
    return mockVehicles
      .filter((v) => v.is_featured)
      .map(withCoverImage)
      .slice(0, limit);
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("vehicles")
    .select("*, images:vehicle_images(*)")
    .eq("is_featured", true)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error || !data) return featured;
  return (data as unknown as Vehicle[]).map(withCoverImage);
}

export async function getRelatedVehicles(vehicle: Vehicle, limit = 3): Promise<Vehicle[]> {
  const { vehicles } = await getVehicles({ brand: vehicle.brand, sort: "newest" });
  const related = vehicles.filter((v) => v.id !== vehicle.id);
  if (related.length > 0) return related.slice(0, limit);

  const { vehicles: all } = await getVehicles({ category: vehicle.category, sort: "newest" });
  return all.filter((v) => v.id !== vehicle.id).slice(0, limit);
}

export async function getVehicleById(id: string): Promise<Vehicle | null> {
  if (!isSupabaseConfigured()) {
    const vehicle = mockVehicles.find((v) => v.id === id);
    return vehicle ? withCoverImage(vehicle) : null;
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("vehicles")
    .select("*, images:vehicle_images(*)")
    .eq("id", id)
    .maybeSingle();

  if (error || !data) return null;
  return withCoverImage(data as unknown as Vehicle);
}

export async function getAllVehiclesForAdmin(query?: string): Promise<Vehicle[]> {
  if (!isSupabaseConfigured()) {
    const filtered = query
      ? mockVehicles.filter((v) =>
          `${v.brand} ${v.model} ${v.trim ?? ""}`.toLowerCase().includes(query.toLowerCase())
        )
      : mockVehicles;
    return applySort(filtered, "newest").map(withCoverImage);
  }

  const supabase = await createClient();
  let q = supabase.from("vehicles").select("*, images:vehicle_images(*)").order("created_at", {
    ascending: false,
  });

  if (query) {
    q = q.or(`brand.ilike.%${query}%,model.ilike.%${query}%`);
  }

  const { data, error } = await q;
  if (error || !data) return [];
  return (data as unknown as Vehicle[]).map(withCoverImage);
}

export interface AdminStats {
  total: number;
  available: number;
  sold: number;
  featured: number;
}

export async function getAdminStats(): Promise<AdminStats> {
  const vehicles = await getAllVehiclesForAdmin();
  return {
    total: vehicles.length,
    available: vehicles.filter((v) => !v.is_sold).length,
    sold: vehicles.filter((v) => v.is_sold).length,
    featured: vehicles.filter((v) => v.is_featured).length,
  };
}

export async function getFilterOptions() {
  if (!isSupabaseConfigured()) {
    const brands = Array.from(new Set(mockVehicles.map((v) => v.brand))).sort();
    const countries = Array.from(new Set(mockVehicles.map((v) => v.country_of_origin))).sort();
    return { brands, countries };
  }

  const supabase = await createClient();
  const { data } = await supabase.from("vehicles").select("brand, country_of_origin");
  const brands = Array.from(new Set((data ?? []).map((v) => v.brand))).sort();
  const countries = Array.from(new Set((data ?? []).map((v) => v.country_of_origin))).sort();
  return { brands, countries };
}
