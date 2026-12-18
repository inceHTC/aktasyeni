"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo } from "react";
import { useProducts } from "@/context/ProductsContext";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { MapPin, Phone, Mail } from "lucide-react";

const quickLinks = [
  { name: "Ana Sayfa", path: "/" },
  { name: "Ürünler", path: "/products" },
  { name: "Kampanyalar", path: "/kampanyalar" },
  { name: "Hakkımızda", path: "/about" },
  { name: "İletişim", path: "/contact" },
  { name: "Kargo Bilgisi", path: "/kargo" },
  { name: "İade ve İptal Politikası", path: "/iade-politikasi" },
];

export default function Footer() {
  const { products } = useProducts();
  const popularProducts = useMemo(() => {
    const items = [...products].filter((product) => product.name && product.inStock);

    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }

    return items.slice(0, 8);
  }, [products]);

  return (
    <footer style={{ backgroundColor: "#1A1A1A", color: "rgba(255,255,255,0.85)" }}>
      {/* Top Section */}
      <div className="container mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Column 1: Company */}
          <div>
            <h5
              className="text-base font-semibold mb-3"
              style={{ color: "#C9963F", fontFamily: "'Playfair Display', serif" }}
            >
              Aktaş Peynircilik
            </h5>
            <div className="w-9 h-0.5 mb-5 rounded" style={{ backgroundColor: "#C9963F" }} />

            <div className="flex flex-col gap-2.5 text-sm" style={{ color: "rgba(255,255,255,0.65)" }}>
              <span className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 flex-shrink-0" style={{ color: "#C9963F" }} />
                Sakarya, Cengiz Topel Cd. No:45, 17200 Biga / Çanakkale
              </span>
              <span className="flex items-center gap-2">
                <Phone size={14} style={{ color: "#C9963F" }} />
                0286 316 99 17
              </span>
              <span className="flex items-center gap-2">
                <Mail size={14} style={{ color: "#C9963F" }} />
                info@aktaspeynirbiga.com.tr
              </span>
            </div>

            {/* Social */}
            <div className="flex gap-4 mt-6">
              {[
                { href: "https://www.facebook.com", icon: <FaFacebook size={18} /> },
                { href: "https://www.instagram.com/aktaspeynir/", icon: <FaInstagram size={18} /> },
                { href: "https://twitter.com", icon: <FaXTwitter size={18} /> },
              ].map(({ href, icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200"
                  style={{ backgroundColor: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.6)" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#C9963F";
                    e.currentTarget.style.color = "#fff";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.08)";
                    e.currentTarget.style.color = "rgba(255,255,255,0.6)";
                  }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h5
              className="text-base font-semibold mb-3"
              style={{ color: "#C9963F", fontFamily: "'Playfair Display', serif" }}
            >
              Hızlı Linkler
            </h5>
            <div className="w-9 h-0.5 mb-5 rounded" style={{ backgroundColor: "#C9963F" }} />
            <ul className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className="text-sm transition-all duration-150 hover:pl-1"
                    style={{ color: "rgba(255,255,255,0.65)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#C9963F")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.65)")}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Featured Products */}
          <div>
            <h5
              className="text-base font-semibold mb-3"
              style={{ color: "#C9963F", fontFamily: "'Playfair Display', serif" }}
            >
              Popüler Ürünler
            </h5>
            <div className="w-9 h-0.5 mb-5 rounded" style={{ backgroundColor: "#C9963F" }} />
            <div className="grid grid-cols-4 gap-x-3 gap-y-4">
              {popularProducts.map((product) => (
                <Link key={product.id} href={`/products/${product.id}`} title={product.name} className="group flex w-16 flex-col items-center gap-1.5">
                  <div
                    className="w-16 h-16 rounded-lg overflow-hidden border-2 transition-all duration-200"
                    style={{ borderColor: "transparent", backgroundColor: "rgba(255,255,255,0.06)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#C9963F")}
                    onMouseLeave={(e) => (e.currentTarget.style.borderColor = "transparent")}
                  >
                    {product.image ? (
                      <Image
                        src={product.image}
                        alt={product.name}
                        width={64}
                        height={64}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-sm font-semibold" style={{ color: "#C9963F" }}>
                        {product.name.charAt(0)}
                      </div>
                    )}
                  </div>
                  <span className="w-full truncate text-center text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>
                    {product.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        className="border-t py-5 text-center text-xs"
        style={{
          borderColor: "rgba(201,150,63,0.2)",
          backgroundColor: "#111",
          color: "rgba(255,255,255,0.35)",
        }}
      >
        &copy; {new Date().getFullYear()} Aktaş Peynircilik. Tüm hakları saklıdır.
      </div>
    </footer>
  );
}
