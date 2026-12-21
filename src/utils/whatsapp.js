// Owner's WhatsApp number, international format, digits only (wa.me requirement).
export const WHATSAPP_NUMBER = "201280287326";

// Live site origin, used to build absolute image URLs for WhatsApp messages
// (WhatsApp auto-previews the image link inside the chat).
export const SITE_ORIGIN = "https://ranosh-flowers.vercel.app";

// Deep link asking for details about one item. The message is always in
// Arabic and uses the item's Arabic name, whatever the site language is.
// When an image path is given, its absolute URL is appended on a new line
// so the owner sees the bouquet photo preview in the chat.
export function whatsappDetailsLink(arabicName, isBouquet = true, imagePath = "") {
  const subject = isBouquet ? `باقة ${arabicName}` : arabicName;
  let message = `مرحباً، عايز أعرف تفاصيل عن ${subject} 🌸`;
  if (imagePath) {
    const imageUrl = imagePath.startsWith("http")
      ? imagePath
      : `${SITE_ORIGIN}${imagePath.startsWith("/") ? "" : "/"}${imagePath}`;
    message += `\n${imageUrl}`;
  }
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
