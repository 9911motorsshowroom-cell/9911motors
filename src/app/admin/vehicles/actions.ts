"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { slugify } from "@/lib/utils";
import type { VehicleFormInput, VehicleFormState } from "@/lib/types";

function parseVehicleInput(formData: FormData): VehicleFormInput {
  return {
    brand: String(formData.get("brand") ?? "").trim(),
    model: String(formData.get("model") ?? "").trim(),
    trim: String(formData.get("trim") ?? "").trim() || null,
    price: Number(formData.get("price") ?? 0),
    currency: (formData.get("currency") as "USD" | "MNT") || "USD",
    year: Number(formData.get("year") ?? new Date().getFullYear()),
    mileage: Number(formData.get("mileage") ?? 0),
    color: String(formData.get("color") ?? "").trim(),
    engine: String(formData.get("engine") ?? "").trim(),
    horsepower: Number(formData.get("horsepower") ?? 0),
    transmission: (formData.get("transmission") as VehicleFormInput["transmission"]) || "automatic",
    fuel_type: (formData.get("fuel_type") as VehicleFormInput["fuel_type"]) || "petrol",
    steering_side: (formData.get("steering_side") as VehicleFormInput["steering_side"]) || "left",
    drive_type: (formData.get("drive_type") as VehicleFormInput["drive_type"]) || "awd",
    country_of_origin: String(formData.get("country_of_origin") ?? "").trim(),
    category: (formData.get("category") as VehicleFormInput["category"]) || "available",
    description_en: String(formData.get("description_en") ?? "").trim(),
    description_mn: String(formData.get("description_mn") ?? "").trim(),
    is_featured: formData.get("is_featured") === "on",
    is_sold: formData.get("is_sold") === "on",
  };
}

async function uploadImages(
  supabase: Awaited<ReturnType<typeof createClient>>,
  vehicleId: string,
  files: File[],
  startPosition: number
) {
  let position = startPosition;
  for (const file of files) {
    if (!file || file.size === 0) continue;
    const ext = file.name.split(".").pop() || "jpg";
    const path = `${vehicleId}/${Date.now()}-${position}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from("vehicle-images")
      .upload(path, file, { contentType: file.type, upsert: false });

    if (uploadError) {
      console.error("uploadImages error", uploadError);
      continue;
    }

    const { data: publicUrl } = supabase.storage.from("vehicle-images").getPublicUrl(path);

    await supabase.from("vehicle_images").insert({
      vehicle_id: vehicleId,
      url: publicUrl.publicUrl,
      path,
      position,
    });

    position += 1;
  }
}

export async function createVehicle(
  _prevState: VehicleFormState,
  formData: FormData
): Promise<VehicleFormState> {
  const input = parseVehicleInput(formData);

  if (!input.brand || !input.model || !input.year) {
    return { error: "missing_fields" };
  }

  const supabase = await createClient();
  const slug = `${slugify(`${input.brand}-${input.model}-${input.year}`)}-${Date.now().toString(36)}`;

  const { data, error } = await supabase
    .from("vehicles")
    .insert({ ...input, slug })
    .select("id")
    .single();

  if (error || !data) {
    console.error("createVehicle error", error);
    return { error: "save_failed" };
  }

  const files = formData.getAll("images") as File[];
  await uploadImages(supabase, data.id, files, 0);

  revalidatePath("/admin/vehicles");
  revalidatePath("/inventory");
  revalidatePath("/");
  redirect("/admin/vehicles");
}

export async function updateVehicle(
  vehicleId: string,
  _prevState: VehicleFormState,
  formData: FormData
): Promise<VehicleFormState> {
  const input = parseVehicleInput(formData);

  if (!input.brand || !input.model || !input.year) {
    return { error: "missing_fields" };
  }

  const supabase = await createClient();

  const { error } = await supabase.from("vehicles").update(input).eq("id", vehicleId);

  if (error) {
    console.error("updateVehicle error", error);
    return { error: "save_failed" };
  }

  // Remove images marked for deletion
  const removeIds = formData.getAll("removeImageIds") as string[];
  if (removeIds.length > 0) {
    const { data: imagesToRemove } = await supabase
      .from("vehicle_images")
      .select("id, path")
      .in("id", removeIds);

    if (imagesToRemove && imagesToRemove.length > 0) {
      await supabase.storage
        .from("vehicle-images")
        .remove(imagesToRemove.map((img) => img.path));
      await supabase
        .from("vehicle_images")
        .delete()
        .in("id", imagesToRemove.map((img) => img.id));
    }
  }

  const { count } = await supabase
    .from("vehicle_images")
    .select("id", { count: "exact", head: true })
    .eq("vehicle_id", vehicleId);

  const files = formData.getAll("images") as File[];
  await uploadImages(supabase, vehicleId, files, count ?? 0);

  revalidatePath("/admin/vehicles");
  revalidatePath("/inventory");
  revalidatePath(`/vehicles/${formData.get("slug")}`);
  revalidatePath("/");
  redirect("/admin/vehicles");
}

export async function deleteVehicle(vehicleId: string) {
  const supabase = await createClient();

  const { data: images } = await supabase
    .from("vehicle_images")
    .select("path")
    .eq("vehicle_id", vehicleId);

  if (images && images.length > 0) {
    await supabase.storage.from("vehicle-images").remove(images.map((img) => img.path));
  }

  await supabase.from("vehicles").delete().eq("id", vehicleId);

  revalidatePath("/admin/vehicles");
  revalidatePath("/inventory");
  revalidatePath("/");
}

export async function toggleSold(vehicleId: string, isSold: boolean) {
  const supabase = await createClient();
  await supabase.from("vehicles").update({ is_sold: !isSold }).eq("id", vehicleId);

  revalidatePath("/admin/vehicles");
  revalidatePath("/inventory");
  revalidatePath("/");
}

export async function toggleFeatured(vehicleId: string, isFeatured: boolean) {
  const supabase = await createClient();
  await supabase.from("vehicles").update({ is_featured: !isFeatured }).eq("id", vehicleId);

  revalidatePath("/admin/vehicles");
  revalidatePath("/inventory");
  revalidatePath("/");
}
