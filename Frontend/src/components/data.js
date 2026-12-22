export const properties = [
  {
    id: 1,
    title: "Sunlit 2BHK in Indiranagar",
    place: "Indiranagar, Bengaluru",
    price: 32000,
    type: "Apartment",
    bhk: "2 BHK",
    furnished: "Semi-furnished",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
    tag: "Verified",
    beds: 2,
    baths: 2,
    area: "1,120 sq ft",
  },
  {
    id: 2,
    title: "Modern studio near HSR Layout",
    place: "HSR Layout, Bengaluru",
    price: 21000,
    type: "Studio",
    bhk: "1 RK",
    furnished: "Fully furnished",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1000&q=85",
    tag: "New",
    beds: 1,
    baths: 1,
    area: "560 sq ft",
  },
  {
    id: 3,
    title: "Calm family home in Koramangala",
    place: "Koramangala, Bengaluru",
    price: 48000,
    type: "Apartment",
    bhk: "3 BHK",
    furnished: "Fully furnished",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85",
    tag: "Verified",
    beds: 3,
    baths: 3,
    area: "1,780 sq ft",
  },
  {
    id: 4,
    title: "Garden-facing home in Whitefield",
    place: "Whitefield, Bengaluru",
    price: 27500,
    type: "Apartment",
    bhk: "2 BHK",
    furnished: "Unfurnished",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85",
    tag: "Popular",
    beds: 2,
    baths: 2,
    area: "1,050 sq ft",
  },
  {
    id: 5,
    title: "Premium 3BHK at Embassy Grove",
    place: "Bellandur, Bengaluru",
    price: 62000,
    type: "Villa",
    bhk: "3 BHK",
    furnished: "Semi-furnished",
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=85",
    tag: "Verified",
    beds: 3,
    baths: 3,
    area: "2,140 sq ft",
  },
  {
    id: 6,
    title: "Compact 1BHK close to metro",
    place: "Jayanagar, Bengaluru",
    price: 18500,
    type: "Apartment",
    bhk: "1 BHK",
    furnished: "Semi-furnished",
    image:
      "https://images.unsplash.com/photo-1560185008-b033106af5c3?auto=format&fit=crop&w=1000&q=85",
    tag: "New",
    beds: 1,
    baths: 1,
    area: "640 sq ft",
  },
];

export const ownerNav = [
  ["owner-overview", "Overview", "grid"],
  ["owner-properties", "Properties & units", "building"],
  ["owner-tenants", "Tenants", "users"],
  ["owner-payments", "Rent & payments", "wallet"],
  ["owner-maintenance", "Maintenance", "tool"],
  ["owner-reports", "Reports", "chart"],
  ["owner-documents", "Document vault", "folder"],
];
export const tenantNav = [
  ["tenant-lease", "My lease", "file"],
  ["tenant-payments", "Pay rent", "wallet"],
  ["tenant-complaints", "Raise complaint", "tool"],
  ["tenant-documents", "Documents", "folder"],
  ["tenant-notices", "Notices", "bell"],
];
export const adminNav = [
  ["admin-overview", "Platform overview", "grid"],
  ["admin-users", "Tenants & owners", "users"],
  ["admin-properties", "Properties & occupants", "building"],
  ["admin-payments", "Rent & dues", "wallet"],
  ["admin-documents", "Agreements & documents", "folder"],
  ["admin-support", "Customer support", "tool"],
  ["admin-reports", "Download reports", "chart"],
];

export const money = (value, compact = false) =>
  compact
    ? `₹${(value / 100000).toFixed(value >= 100000 ? 2 : 1)}L`
    : `₹${Number(value).toLocaleString("en-IN")}`;
export const dateNow = "December 2026";
