"use client";

import { useActionState, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { Trash2, Upload } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import {
  DRIVE_TYPES,
  FUEL_TYPES,
  STEERING_SIDES,
  TRANSMISSIONS,
  VEHICLE_CATEGORIES,
  type Vehicle,
  type VehicleFormState,
} from "@/lib/types";

type Action = (state: VehicleFormState, formData: FormData) => Promise<VehicleFormState>;

function SubmitButton() {
  const { t } = useLanguage();
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-[1.01] disabled:opacity-60 sm:w-auto sm:px-12"
    >
      {pending ? t.admin.saving : t.admin.saveVehicle}
    </button>
  );
}

export function VehicleForm({ vehicle, action }: { vehicle?: Vehicle; action: Action }) {
  const { t } = useLanguage();
  const [state, formAction] = useActionState<VehicleFormState, FormData>(action, {});
  const [newImages, setNewImages] = useState<{ file: File; preview: string }[]>([]);
  const [removeIds, setRemoveIds] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const inputClass =
    "w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold";
  const labelClass = "mb-1.5 block text-sm font-medium";
  const sectionClass = "rounded-2xl border border-border bg-surface-2 p-5 sm:p-6";
  const sectionTitleClass = "mb-4 font-display text-lg font-semibold text-gold";

  const onFilesSelected = (files: FileList | null) => {
    if (!files) return;
    // Replace rather than append: the underlying <input> only retains the
    // most recent selection, so previews must match what will be submitted.
    const arr = Array.from(files).map((file) => ({ file, preview: URL.createObjectURL(file) }));
    setNewImages(arr);
  };

  const removeNewImage = (index: number) => {
    setNewImages((prev) => {
      const next = prev.filter((_, i) => i !== index);
      if (fileInputRef.current) {
        const dataTransfer = new DataTransfer();
        next.forEach((img) => dataTransfer.items.add(img.file));
        fileInputRef.current.files = dataTransfer.files;
      }
      return next;
    });
  };

  const toggleRemoveExisting = (id: string) => {
    setRemoveIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <form action={formAction} className="space-y-6">
      {vehicle?.slug && <input type="hidden" name="slug" value={vehicle.slug} />}

      {/* Basic Info */}
      <section className={sectionClass}>
        <h2 className={sectionTitleClass}>{t.admin.basicInfo}</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className={labelClass}>{t.inventory.brand} *</label>
            <input name="brand" required defaultValue={vehicle?.brand} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>{t.inventory.model} *</label>
            <input name="model" required defaultValue={vehicle?.model} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Trim</label>
            <input name="trim" defaultValue={vehicle?.trim ?? ""} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>{t.vehicle.year} *</label>
            <input
              type="number"
              name="year"
              required
              min={1990}
              max={new Date().getFullYear() + 1}
              defaultValue={vehicle?.year ?? new Date().getFullYear()}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>{t.vehicle.color}</label>
            <input name="color" defaultValue={vehicle?.color} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>{t.vehicle.countryOfOrigin}</label>
            <input
              name="country_of_origin"
              defaultValue={vehicle?.country_of_origin}
              className={inputClass}
            />
          </div>
        </div>
      </section>

      {/* Pricing & Status */}
      <section className={sectionClass}>
        <h2 className={sectionTitleClass}>{t.admin.pricing}</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className={labelClass}>Price *</label>
            <input
              type="number"
              name="price"
              required
              min={0}
              step="100"
              defaultValue={vehicle?.price}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Currency</label>
            <select name="currency" defaultValue={vehicle?.currency ?? "MNT"} className={inputClass}>
              <option value="MNT">MNT (₮)</option>
              <option value="USD">USD</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>{t.inventory.status}</label>
            <select name="category" defaultValue={vehicle?.category ?? "available"} className={inputClass}>
              {VEHICLE_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c === "available" ? t.inventory.categoryAvailable : t.inventory.categoryImport}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-6">
          <label className="flex items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              name="is_featured"
              defaultChecked={vehicle?.is_featured}
              className="h-4 w-4 accent-[var(--gold)]"
            />
            {t.admin.featured}
          </label>
          <label className="flex items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              name="is_sold"
              defaultChecked={vehicle?.is_sold}
              className="h-4 w-4 accent-[var(--gold)]"
            />
            {t.common.sold}
          </label>
        </div>
      </section>

      {/* Specifications */}
      <section className={sectionClass}>
        <h2 className={sectionTitleClass}>{t.admin.specs}</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className={labelClass}>{t.vehicle.mileage} (km)</label>
            <input
              type="number"
              name="mileage"
              min={0}
              defaultValue={vehicle?.mileage ?? 0}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>{t.vehicle.engine}</label>
            <input name="engine" defaultValue={vehicle?.engine} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>{t.vehicle.horsepower}</label>
            <input
              type="number"
              name="horsepower"
              min={0}
              defaultValue={vehicle?.horsepower ?? 0}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>{t.vehicle.transmission}</label>
            <select name="transmission" defaultValue={vehicle?.transmission ?? "automatic"} className={inputClass}>
              {TRANSMISSIONS.map((tr) => (
                <option key={tr} value={tr}>
                  {t.vehicle[tr]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>{t.vehicle.fuelType}</label>
            <select name="fuel_type" defaultValue={vehicle?.fuel_type ?? "petrol"} className={inputClass}>
              {FUEL_TYPES.map((f) => (
                <option key={f} value={f}>
                  {t.vehicle[f]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>{t.vehicle.steeringSide}</label>
            <select name="steering_side" defaultValue={vehicle?.steering_side ?? "left"} className={inputClass}>
              {STEERING_SIDES.map((s) => (
                <option key={s} value={s}>
                  {t.vehicle[s]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>{t.vehicle.driveType}</label>
            <select name="drive_type" defaultValue={vehicle?.drive_type ?? "awd"} className={inputClass}>
              {DRIVE_TYPES.map((d) => (
                <option key={d} value={d}>
                  {t.vehicle[d]}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Descriptions */}
      <section className={sectionClass}>
        <h2 className={sectionTitleClass}>{t.admin.descriptions}</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>English</label>
            <textarea
              name="description_en"
              rows={4}
              defaultValue={vehicle?.description_en}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Монгол</label>
            <textarea
              name="description_mn"
              rows={4}
              defaultValue={vehicle?.description_mn}
              className={inputClass}
            />
          </div>
        </div>
      </section>

      {/* Images */}
      <section className={sectionClass}>
        <h2 className={sectionTitleClass}>{t.admin.images}</h2>

        {vehicle?.images && vehicle.images.length > 0 && (
          <div className="mb-4 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
            {vehicle.images.map((img) => (
              <div key={img.id} className="group relative aspect-square overflow-hidden rounded-lg border border-border">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.url} alt="" className="h-full w-full object-cover" />
                <label className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/0 transition-colors group-hover:bg-black/50">
                  <input
                    type="checkbox"
                    name="removeImageIds"
                    value={img.id}
                    checked={removeIds.includes(img.id)}
                    onChange={() => toggleRemoveExisting(img.id)}
                    className="hidden"
                  />
                  <span
                    className={
                      removeIds.includes(img.id)
                        ? "rounded-full bg-red-500 p-1.5 text-white"
                        : "rounded-full bg-black/60 p-1.5 text-white opacity-0 group-hover:opacity-100"
                    }
                  >
                    <Trash2 size={14} />
                  </span>
                </label>
              </div>
            ))}
          </div>
        )}

        <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border p-8 text-center transition-colors hover:border-gold">
          <Upload size={24} className="text-gold" />
          <span className="text-sm font-medium">{t.admin.uploadImages}</span>
          <input
            ref={fileInputRef}
            type="file"
            name="images"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => onFilesSelected(e.target.files)}
          />
        </label>

        {newImages.length > 0 && (
          <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
            {newImages.map((img, i) => (
              <div key={img.preview} className="group relative aspect-square overflow-hidden rounded-lg border border-border">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.preview} alt="" className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={() => removeNewImage(i)}
                  className="absolute right-1 top-1 rounded-full bg-black/60 p-1 text-white opacity-0 transition-opacity group-hover:opacity-100"
                  aria-label="Remove"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {state.error && (
        <p className="rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-500">
          {state.error === "missing_fields"
            ? "Please fill in all required fields."
            : "Something went wrong. Please try again."}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        <SubmitButton />
      </div>
    </form>
  );
}
