import Image from "next/image";

export function HeroHeader() {
  return (
    <section
      aria-label="Header image"
      className="border-b border-border"
    >
      <div className="slide-up relative h-65 sm:h-80 md:h-105 lg:h-125 w-full overflow-hidden bg-sky-500 dark:bg-sky-700">
        <Image
          src="/images/hero/Face_foto_picel_wolken 4.png"
          alt="header picture"
          fill
          priority
          className="object-cover object-center" /*cropt header image*/
        />
      </div>
    </section>
  );
}