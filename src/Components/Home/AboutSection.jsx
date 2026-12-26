import { motion, useReducedMotion } from "motion/react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

function AboutSection({ variant = "full" }) {
  const isTeaser = variant === "teaser";
  const { t, i18n } = useTranslation();
  const reduceMotion = useReducedMotion();

  const language = i18n.resolvedLanguage || i18n.language || "en";
  const isArabic = language.startsWith("ar");

  const reveal = {
    initial: reduceMotion ? false : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.7, ease: "easeOut" },
  };

  return (
    <section
      id="our-story"
      className="overflow-hidden bg-flower-champagne py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        {/* Editorial image */}
        <motion.div
          {...reveal}
          className="relative mx-auto w-full max-w-2xl lg:mx-0"
        >
          <div className="absolute -right-3 -top-3 h-full w-full border border-flower-gold/60 sm:-right-5 sm:-top-5" />

          <div className="relative aspect-[5/4] overflow-hidden bg-[#E9DCD0]">
            <img
              src="/images/about.png"
              alt={t("about.imageAlt")}
              loading="lazy"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-flower-ink/20 to-transparent" />
          </div>

          <div
            className={`absolute -bottom-5 ${
              isArabic ? "-left-2 sm:-left-5" : "-right-2 sm:-right-5"
            } border border-flower-gold/50 bg-flower-champagne px-5 py-4 sm:px-7`}
          >
            <p className="font-display text-xl italic text-flower-burgundy sm:text-2xl">
              {t("about.imageCaption")}
            </p>
          </div>
        </motion.div>

        {/* Brand story */}
        <motion.div
          {...reveal}
          transition={{
            duration: 0.7,
            delay: reduceMotion ? 0 : 0.15,
            ease: "easeOut",
          }}
          className={`pt-5 lg:pt-0 ${isArabic ? "text-right" : "text-left"}`}
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-flower-rose" />
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-flower-rose sm:text-sm">
              {t("about.eyebrow")}
            </p>
          </div>

          <h2 className="max-w-xl font-display text-4xl leading-tight text-flower-burgundy sm:text-5xl lg:text-6xl">
            {t("about.title")}
          </h2>

          <p className="mt-7 max-w-xl text-sm leading-8 text-flower-ink/75 sm:text-base sm:leading-9">
            {t("about.description")}
          </p>

          {!isTeaser && (
            <p className="mt-5 max-w-xl text-sm leading-8 text-flower-ink/75 sm:text-base sm:leading-9">
              {t("about.story1")}
            </p>
          )}

          {!isTeaser && (
            <p className="mt-5 max-w-xl text-sm leading-8 text-flower-ink/75 sm:text-base sm:leading-9">
              {t("about.story2")}
            </p>
          )}

          {!isTeaser && (
            <p className="mt-5 max-w-xl text-sm leading-8 text-flower-ink/75 sm:text-base sm:leading-9">
              {t("about.story3")}
            </p>
          )}

          <div className="mt-7 flex items-center gap-4">
            <span className="text-2xl text-flower-gold" aria-hidden="true">
              ✳
            </span>
            <p className="font-display text-xl italic text-flower-burgundy sm:text-2xl">
              {t("about.signature")}
            </p>
          </div>

          {isTeaser && (
            <Link
              to="/our-story"
              className="mt-8 inline-flex items-center border-b border-flower-gold pb-2 text-sm font-semibold text-flower-burgundy transition-colors hover:border-flower-burgundy"
            >
              {t("about.readStory")} →
            </Link>
          )}

          <div className="mt-9 h-px w-24 bg-flower-gold/70" />
        </motion.div>
      </div>

      {/* Customer moments */}
      {!isTeaser && (
      <motion.div
        {...reveal}
        className="mx-auto mt-20 max-w-7xl px-5 sm:mt-24 sm:px-8"
      >
        <div
          className={`mb-10 flex items-center gap-3 ${
            isArabic ? "flex-row-reverse text-right" : ""
          }`}
        >
          <span className="h-px w-10 bg-flower-rose" />
          <h3 className="font-display text-3xl text-flower-burgundy sm:text-4xl">
            {t("about.galleryTitle")}
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8">
          {[
            "834868349_2623676884744201_7650952209885871360_n.jpg",
            "935832013_122202447878839608_811008338040409676_n.jpg",
            "935832094_122200815626839608_6865805436342055125_n.jpg",
          ].map((photo) => (
            <figure
              key={photo}
              className="overflow-hidden border border-flower-gold/40 bg-white p-2"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={`/images/${photo}`}
                  alt={t("about.galleryAlt")}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </figure>
          ))}
        </div>
      </motion.div>
      )}
    </section>
  );
}

export default AboutSection;
