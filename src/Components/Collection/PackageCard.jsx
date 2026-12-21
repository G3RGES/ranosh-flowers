import { useTranslation } from "react-i18next";
import { MessageCircle } from "lucide-react";
import { whatsappDetailsLink } from "../../utils/whatsapp";

function PackageCard({ packageItem }) {
  const { t } = useTranslation();

  return (
    <article className="group min-w-0">
      <div className="aspect-[4/5] overflow-hidden bg-[#E9DCD0]">
        <img
          src={packageItem.image}
          alt={t(packageItem.nameKey)}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <div className="pt-5">
        <h2 className="font-display text-2xl text-flower-burgundy">
          {t(packageItem.nameKey)}
        </h2>

        <p className="mt-2 text-sm leading-7 text-flower-ink/70">
          {t(packageItem.descriptionKey)}
        </p>

        <a
          href={whatsappDetailsLink(
            t(packageItem.nameKey, { lng: "ar" }),
            false
          )}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#25D366]/50 px-5 py-2.5 text-sm font-medium text-flower-burgundy transition-colors duration-300 hover:border-[#25D366] hover:bg-[#25D366]/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366]"
        >
          <MessageCircle size={16} className="text-[#1DA851]" />
          {t("collection.askWhatsApp")}
        </a>
      </div>
    </article>
  );
}

export default PackageCard;
