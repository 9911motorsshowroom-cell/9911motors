# Admin Guide

The admin panel is designed to be as simple as posting a listing on Facebook Marketplace — no technical knowledge required.

## Signing in

1. Go to `/admin/login`.
2. Enter the email and password for your admin account (created in Supabase — see [DEPLOYMENT.md](DEPLOYMENT.md#4-create-an-admin-account)).
3. You'll land on the **Dashboard**.

## Dashboard

The dashboard shows a quick overview:

- **Total vehicles**
- **Available** (not sold)
- **Sold**
- **Featured**

Use the **Add Vehicle** button to list a new car, or **Manage Vehicles** to view/edit the full inventory.

## Adding a vehicle

1. Go to **Manage Vehicles → Add Vehicle**.
2. Fill in the form, organized into sections:
   - **Basic Info**: Brand, Model, Trim, Year, Color, Country of Origin
   - **Pricing & Status**: Price, Currency (USD/MNT), Category (*Available in Mongolia* or *Import On Demand*), Featured, Sold
   - **Specifications**: Mileage, Engine, Horsepower, Transmission, Fuel Type, Steering Side, Drive Type
   - **Description**: separate text fields for English and Mongolian
   - **Images**: drag/select multiple photos — the first image becomes the cover photo shown on listing cards
3. Click **Save**. The vehicle is published immediately and appears in the public inventory.

## Editing a vehicle

1. Go to **Manage Vehicles**.
2. Use the search box to quickly find a vehicle by brand or model.
3. Click a vehicle to open its edit page.
4. Update any fields, add new photos, or check existing photos for removal.
5. Click **Save** to apply changes.

## Marking a vehicle as Sold or Featured

From **Manage Vehicles**, each listing card has quick-toggle buttons:

- **Sold** — instantly marks the vehicle as sold (shows a "Sold" badge on the public site and strikes through the price)
- **Featured** — adds the vehicle to the homepage's featured carousel

No need to open the edit form for these — one click is enough.

## Deleting a vehicle

Click **Delete** on a vehicle card. You'll be asked to confirm — this permanently removes the listing and its photos.

## Signing out

Click **Sign Out** in the admin header at any time.

## Tips

- Keep the **first uploaded photo** as the best exterior shot — it's used as the cover image everywhere (listing cards, search results, Open Graph previews).
- Fill in both the English and Mongolian descriptions so the listing reads well for all visitors.
- Use **Featured** sparingly — it's meant to highlight your best 4–6 vehicles on the homepage.
