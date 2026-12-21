// Owner's WhatsApp number, international format, digits only (wa.me requirement).
export const WHATSAPP_NUMBER = "201280287326";

// Deep link asking for details about one item. The message is always in
// Arabic and uses the item's Arabic name, whatever the site language is.
export function whatsappDetailsLink(arabicName, isBouquet = true) {
  const subject = isBouquet ? `باقة ${arabicName}` : arabicName;
  const message = `مرحباً، عايز أعرف تفاصيل عن ${subject}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
