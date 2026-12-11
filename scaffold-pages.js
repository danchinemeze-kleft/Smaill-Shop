// Run from the project root: node scaffold-pages.js
// Creates placeholder pages in src/app (Next.js App Router). Skips files that already exist.
const fs = require("fs");
const path = require("path");

const pages = [
  // Public / shopper
  ["markets", "Markets"],
  ["[city]", "City"],
  ["[city]/[market]", "Market Feed"],
  ["vendor/[id]", "Vendor Profile"],
  ["product/[id]", "Product"],
  ["search", "Search"],
  ["following", "Following"],
  ["cart", "Cart"],
  ["checkout", "Checkout"],
  ["orders", "My Orders"],
  ["orders/[id]", "Order Details"],
  ["report", "Report a Problem"],
  // Auth and account
  ["login", "Login"],
  ["signup", "Sign Up"],
  ["account", "My Account"],
  // Vendor
  ["vendor/apply", "Become a Vendor"],
  ["vendor/verify", "Vendor Verification"],
  ["vendor/dashboard", "Vendor Dashboard"],
  ["vendor/posts/new", "New Post"],
  ["vendor/orders", "Vendor Orders"],
  // Admin
  ["admin", "Admin"],
  ["admin/verifications", "Verification Queue"],
  ["admin/vendors", "Vendors"],
  ["admin/disputes", "Disputes"],
  // Info
  ["about", "About"],
  ["how-it-works", "How It Works"],
  ["help", "Help"],
  ["terms", "Terms"],
  ["privacy", "Privacy Policy"],
];

for (const [route, title] of pages) {
  const dir = path.join("src", "app", route);
  const file = path.join(dir, "page.tsx");
  if (fs.existsSync(file)) {
    console.log("skip   ", file);
    continue;
  }
  fs.mkdirSync(dir, { recursive: true });
  const name = title.replace(/[^A-Za-z]/g, "") + "Page";
  fs.writeFileSync(
    file,
    `export default function ${name}() {\n  return (\n    <main className="p-6">\n      <h1 className="text-2xl font-bold">${title}</h1>\n    </main>\n  );\n}\n`
  );
  console.log("created", file);
}