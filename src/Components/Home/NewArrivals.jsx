import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import products from "../../data/products";

function NewArrivals() {
  const { t, i18n } = useTranslation();
  const isArabic = (i18n.resolvedLanguage || "en").startsWith("ar");
  const newItems = products.filter((item) => item.isNew);

  if (newItems.length === 0) return null;

  return (
    <section className="bg-flower-champagne/60 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div
          className={`mb-12 flex flex-col gap-5 sm:mb-14 sm:flex-row sm:items-end sm:justify-between ${
            isArabic ? "text-right" : "text-left"
          }`}
        >
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-flower-rose sm:text-sm">
              {t("newArrivals.eyebrow")}
            </p>

            <h2 className="font-display text-4xl text-flower-burgundy sm:text-5xl lg:text-6xl">
              {t("newArrivals.title")}
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-flower-ink/70 sm:text-base">
              {t("newArrivals.description")}
            </p>
          </div>

          <Link
            to="/collection"
            className="inline-flex w-fit items-center border-b border-flower-gold pb-2 text-sm font-semibold text-flower-burgundy transition-colors hover:border-flower-burgundy"
          >
            {t("newArrivals.viewAll")} →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-5">
          {newItems.map((bouquet) => (
            <article key={bouquet.id} className="group">
              <Link
                to="/collection"
                className="relative block overflow-hidden bg-flower-champagne"
                aria-label={t(bouquet.nameKey)}
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={bouquet.image}
                    alt={t(bouquet.nameKey)}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <span className="absolute start-3 top-3 rounded-full bg-flower-burgundy px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-flower-champagne">
                  {t("newArrivals.badge")}
                </span>
              </Link>

              <div className={`pt-4 ${isArabic ? "text-right" : "text-left"}`}>
                <h3 className="font-display text-xl text-flower-burgundy">
                  {t(bouquet.nameKey)}
                </h3>

                <p className="mt-1.5 text-sm leading-6 text-flower-ink/70">
                  {t(bouquet.descriptionKey)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default NewArrivals;
