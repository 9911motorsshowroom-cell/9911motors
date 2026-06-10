// Curated list of popular luxury/import brands and their most common models.
// Used to power the click-to-select brand/model filters in the inventory UI.

export interface BrandModels {
  brand: string;
  models: string[];
}

export const POPULAR_BRANDS: BrandModels[] = [
  { brand: "Toyota", models: ["Camry", "Land Cruiser", "RAV4", "Prado"] },
  { brand: "Lexus", models: ["LX", "RX", "GX", "ES"] },
  { brand: "Mercedes-Benz", models: ["C-Class", "E-Class", "S-Class", "GLE", "GLS"] },
  { brand: "BMW", models: ["3 Series", "5 Series", "7 Series", "X5", "X7"] },
  { brand: "Audi", models: ["A4", "A6", "A8", "Q5", "Q7", "Q8"] },
  { brand: "Porsche", models: ["911", "Cayenne", "Macan", "Panamera", "Taycan"] },
  { brand: "Land Rover", models: ["Range Rover", "Range Rover Sport", "Discovery", "Defender"] },
  { brand: "Ferrari", models: ["Roma", "Portofino", "296", "SF90", "Purosangue"] },
  { brand: "Lamborghini", models: ["Urus", "Huracan", "Aventador", "Revuelto"] },
  { brand: "Bentley", models: ["Bentayga", "Continental GT", "Flying Spur"] },
  { brand: "Rolls-Royce", models: ["Cullinan", "Ghost", "Phantom", "Wraith"] },
  { brand: "Maserati", models: ["Levante", "Ghibli", "Quattroporte", "GranTurismo"] },
  { brand: "Genesis", models: ["G80", "G90", "GV70", "GV80"] },
  { brand: "Hyundai", models: ["Sonata", "Elantra", "Tucson", "Santa Fe", "Palisade"] },
  { brand: "Kia", models: ["K5", "Sportage", "Sorento", "Telluride", "Carnival"] },
];

export function getModelsForBrand(brand: string): string[] {
  return POPULAR_BRANDS.find((b) => b.brand === brand)?.models ?? [];
}
