/** Brightnest content (all original copy). */
export const services = [
  { slug: "residential-cleaning", name: "Residential Cleaning", icon: "home", from: 89, tint: "#E8F5FE", short: "Regular dusting, vacuuming, mopping and tidying for every room of your home.", includes: ["Dusting all reachable surfaces", "Vacuum & mop all floors", "Kitchen counters, sink & hob", "Bathrooms scrubbed & disinfected", "Beds made, bins emptied"] },
  { slug: "deep-cleaning", name: "Deep Cleaning", icon: "sparkle", from: 179, tint: "#FFF8D6", short: "Top-to-bottom reset including baseboards, grout, appliances and hard-to-reach spots.", includes: ["Everything in Residential", "Inside oven & fridge", "Baseboards, doors & frames", "Grout & limescale treatment", "Light fixtures & vents"] },
  { slug: "office-cleaning", name: "Office Cleaning", icon: "building", from: 149, tint: "#E7FAF6", short: "Desks, meeting rooms, kitchens and restrooms cleaned before your team arrives.", includes: ["Desks & keyboards sanitised", "Kitchen & break areas", "Restrooms restocked", "Floors vacuumed & mopped", "Flexible after-hours slots"] },
  { slug: "move-in-move-out", name: "Move-In / Move-Out", icon: "box", from: 229, tint: "#F1ECFF", short: "Empty-property cleans that help you get your deposit back or start fresh.", includes: ["Inside all cupboards & drawers", "Appliances inside & out", "Walls spot-cleaned", "Windows (interior)", "Deposit-back guarantee"] },
  { slug: "post-renovation", name: "Post-Renovation", icon: "hammer", from: 259, tint: "#FFEFE6", short: "Fine dust, paint splatter and debris removed so your new space is ready to enjoy.", includes: ["HEPA dust extraction", "Paint & adhesive removal", "Window frames & sills", "Fixture polishing", "Debris bagged & removed"] },
  { slug: "carpet-upholstery", name: "Carpet & Upholstery", icon: "sofa", from: 99, tint: "#E8F5FE", short: "Hot-water extraction that lifts stains, allergens and odours from fabrics.", includes: ["Pre-treatment of stains", "Hot-water extraction", "Pet-odour neutraliser", "Fast-dry fans", "Fabric protector (optional)"] },
] as const;

export const plans = [
  { name: "One-time", price: 49, unit: "hour / cleaner", features: ["Any service, any day", "Eco-friendly products", "Satisfaction guarantee"], popular: false },
  { name: "Recurring", price: 43, unit: "hour / cleaner", features: ["Weekly or bi-weekly", "Same trusted cleaner", "Skip or pause anytime", "Priority booking"], popular: true },
  { name: "Office & Commercial", price: 40, unit: "hour / cleaner", features: ["After-hours cleaning", "Dedicated supervisor", "Monthly invoicing"], popular: false },
];

export const reasons = [
  ["Vetted professionals", "Every cleaner is background-checked, insured and trained in-house for 40 hours."],
  ["Tailored to you", "Tell us your priorities — we build a checklist around your home, not a template."],
  ["Eco-certified products", "Non-toxic, plant-based solutions that are safe for kids, pets and the planet."],
  ["Always on time", "Arrival windows of 30 minutes and live SMS updates on the day."],
  ["Clear pricing", "Upfront quotes with no hidden fees. You see the price before you book."],
  ["Happiness guarantee", "Not perfect? We come back within 24 hours and re-clean for free."],
];

export const steps = [
  ["Book online", "Pick a service, date and time in under 60 seconds — get an instant estimate."],
  ["We clean", "Your vetted, insured cleaner arrives on time with every supply needed."],
  ["You relax", "Come home to a sparkling space. Rate the clean and rebook with one tap."],
];

export const testimonials = [
  { name: "Carla R.", place: "Brooklyn", text: "Prompt, thorough and genuinely friendly. They clean exactly how I like it and use products that don't make my eyes water." },
  { name: "Ethan B.", place: "Queens", text: "Booked a move-out clean on a Friday, got my full deposit back on Monday. Worth every cent." },
  { name: "Priya H.", place: "Jersey City", text: "Our office has never looked this good. The team works after hours and nobody even notices they were there — except for the shine." },
  { name: "Marcus G.", place: "Manhattan", text: "Same cleaner every two weeks for a year now. Reliable, careful with our things and great with the dog." },
];

export const projects = [
  { title: "Loft apartment deep clean", type: "Deep Cleaning", area: "1,200 sq ft", tint: "#E8F5FE" },
  { title: "Tech startup office", type: "Office Cleaning", area: "6,500 sq ft", tint: "#E7FAF6" },
  { title: "Townhouse after renovation", type: "Post-Renovation", area: "2,800 sq ft", tint: "#FFEFE6" },
  { title: "Family home move-out", type: "Move-In / Move-Out", area: "1,900 sq ft", tint: "#F1ECFF" },
  { title: "Dental clinic weekly care", type: "Office Cleaning", area: "1,500 sq ft", tint: "#FFF8D6" },
  { title: "Velvet sofa restoration", type: "Carpet & Upholstery", area: "3 pieces", tint: "#E8F5FE" },
];

export const posts = [
  { slug: "10-minute-daily-reset", title: "The 10-Minute Daily Reset That Keeps Homes Tidy", date: "2026-11-24", tag: "Tips", excerpt: "A short evening routine that makes weekly cleans faster and mornings calmer.", body: ["Ten minutes a day beats three hours on Saturday.", "## Start with surfaces", "Clear the kitchen counter and coffee table first — they set the tone for the room.", "## One load, one sweep", "Start a dishwasher load and run a quick sweep of high-traffic floors.", "## Reset the entry", "Shoes away, keys hung, post sorted. Walking into calm changes your evening."] },
  { slug: "green-cleaning-swaps", title: "Five Green Cleaning Swaps That Actually Work", date: "2026-11-08", tag: "Eco", excerpt: "Vinegar, baking soda and citric acid — when to use each, and when not to.", body: ["Eco cleaning doesn't mean compromising on results.", "## Vinegar for glass", "Diluted 1:1 with water, it leaves streak-free windows. Avoid natural stone.", "## Citric acid for limescale", "Faster than vinegar on taps and kettles, and it smells far better."] },
  { slug: "prepare-for-your-first-clean", title: "How to Prepare for Your First Professional Clean", date: "2026-10-21", tag: "Guides", excerpt: "A quick checklist so your cleaner can focus on what matters most.", body: ["You don't need to clean before the cleaners — but a little prep helps.", "## Clear the clutter", "Pick up toys and clothes so surfaces can be reached.", "## Share priorities", "Tell us the two rooms that matter most and we'll start there."] },
];

export const faqs = [
  ["Do I need to be home during the clean?", "No. Many clients give us a key or door code. Every cleaner is insured and background-checked."],
  ["Do you bring your own supplies?", "Yes — all equipment and eco-certified products are included. Prefer your own? Just let us know."],
  ["How is the price calculated?", "By service type, home size and extras. The booking form shows an instant estimate before you confirm."],
  ["What if I'm not happy?", "Tell us within 24 hours and we'll re-clean the area for free."],
];

export const fmtDate = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

/** Price estimate shared by the booking form (client) and the API (server). */
export const EXTRAS = { oven: 35, fridge: 30, windows: 45, laundry: 25, balcony: 30 } as const;
export function estimate(serviceSlug: string, bedrooms: number, bathrooms: number, extras: string[], frequency: string) {
  const s = services.find((x) => x.slug === serviceSlug);
  if (!s) return null;
  let total = s.from + Math.max(0, bedrooms - 1) * 22 + Math.max(0, bathrooms - 1) * 18;
  total += extras.reduce((n, e) => n + (EXTRAS[e as keyof typeof EXTRAS] ?? 0), 0);
  const discount = frequency === "weekly" ? 0.15 : frequency === "biweekly" ? 0.1 : 0;
  return Math.round(total * (1 - discount));
}
