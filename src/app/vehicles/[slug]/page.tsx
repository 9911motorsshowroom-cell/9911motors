import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { getRelatedVehicles, getVehicleBySlug, getVehicles } from "@/lib/data";
import { VehicleGallery } from "@/components/vehicles/VehicleGallery";
import { VehicleDetails } from "@/components/vehicles/VehicleDetails";
import { RelatedVehicles } from "@/components/vehicles/RelatedVehicles";
import { siteConfig } from "@/lib/config";

export async function generateStaticParams() {
  const { vehicles } = await getVehicles({ page: 1 });
  return vehicles.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = await getVehicleBySlug(slug);
  if (!vehicle) return {};

  const title = `${vehicle.brand} ${vehicle.model} ${vehicle.trim ?? ""} (${vehicle.year})`.trim();
  const description = vehicle.description_en || vehicle.description_mn;

  return {
    title,
    description,
    alternates: { canonical: `/vehicles/${vehicle.slug}` },
    openGraph: {
      title,
      description,
      images: vehicle.cover_image ? [{ url: vehicle.cover_image }] : undefined,
    },
  };
}

export default async function VehiclePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vehicle = await getVehicleBySlug(slug);
  if (!vehicle) notFound();

  const related = await getRelatedVehicles(vehicle, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Vehicle",
    name: `${vehicle.brand} ${vehicle.model} ${vehicle.trim ?? ""}`.trim(),
    brand: vehicle.brand,
    model: vehicle.model,
    vehicleModelDate: String(vehicle.year),
    mileageFromOdometer: {
      "@type": "QuantitativeValue",
      value: vehicle.mileage,
      unitCode: "KMT",
    },
    fuelType: vehicle.fuel_type,
    vehicleTransmission: vehicle.transmission,
    color: vehicle.color,
    vehicleEngine: {
      "@type": "EngineSpecification",
      name: vehicle.engine,
      enginePower: {
        "@type": "QuantitativeValue",
        value: vehicle.horsepower,
        unitText: "HP",
      },
    },
    image: vehicle.images?.map((i) => i.url) ?? [],
    offers: {
      "@type": "Offer",
      price: vehicle.price,
      priceCurrency: vehicle.currency,
      availability: vehicle.is_sold
        ? "https://schema.org/SoldOut"
        : "https://schema.org/InStock",
      url: `${siteConfig.url}/vehicles/${vehicle.slug}`,
      seller: {
        "@type": "AutoDealer",
        name: siteConfig.name,
      },
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Link
        href="/inventory"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-gold"
      >
        <ChevronLeft size={16} />
        Inventory
      </Link>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <VehicleGallery images={vehicle.images ?? []} alt={`${vehicle.brand} ${vehicle.model}`} />
        <VehicleDetails vehicle={vehicle} />
      </div>

      <RelatedVehicles vehicles={related} />
    </div>
  );
}
