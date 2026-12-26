// Owner's WhatsApp number, international format, digits only (wa.me requirement).
export const WHATSAPP_NUMBER = "201280287326";

// Live site origin, used to build bouquet share links for WhatsApp.
// /api/share serves Open Graph tags so WhatsApp previews the bouquet photo;
// a raw image URL gets no preview card.
export const SITE_ORIGIN = "https://ranosh-flowers.vercel.app";

// Deep link asking for details about one item. The message is always in
// Arabic and uses the item's Arabic name, whatever the site language is.
// When a product id is given, its share link is appended on a new line
// so the owner sees the bouquet photo preview in the chat.
export function whatsappDetailsLink(arabicName, isBouquet = true, productId = "") {
  const subject = isBouquet ? `باقة ${arabicName}` : arabicName;
  let message = `مرحباً، عايز أعرف تفاصيل عن ${subject} 🌸`;
  if (productId) {
    message += `\n${SITE_ORIGIN}/api/share?id=${encodeURIComponent(productId)}`;
  }
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
