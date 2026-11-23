
'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function ServicesCarousel({ items = [] }) {
  const containerRef = useRef(null);
  const cardRefs = useRef([]);
  const autoScrollRef = useRef(null);
  const isScrollingRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(
    items.length > 2 ? 1 : 0
  );
  const [paused, setPaused] = useState(false);

  // Keep active index valid when CMS items change.
  useEffect(() => {
    if (!items.length) {
      setActiveIndex(0);
      return;
    }

    setActiveIndex((current) =>
      Math.min(current, items.length - 1)
    );
  }, [items.length]);

  // Scroll to a particular card.
  const scrollToCard = useCallback((index) => {
    const container = containerRef.current;
    const card = cardRefs.current[index];

    if (!container || !card) return;

    const targetPosition =
      card.offsetLeft -
      (container.clientWidth - card.offsetWidth) / 2;

    isScrollingRef.current = true;

    container.scrollTo({
      left: Math.max(0, targetPosition),
      behavior: 'smooth',
    });

    setActiveIndex(index);

    // Allow smooth scrolling to finish before manual scroll detection.
    window.clearTimeout(autoScrollRef.current);

    autoScrollRef.current = window.setTimeout(() => {
      isScrollingRef.current = false;
    }, 700);
  }, []);

  // Move carousel when active index changes.
  useEffect(() => {
    if (items.length) {
      scrollToCard(activeIndex);
    }
  }, [activeIndex, items.length, scrollToCard]);

  // Automatic carousel movement.
  useEffect(() => {
    if (paused || items.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) =>
        (current + 1) % items.length
      );
    }, 4500);

    return () => window.clearInterval(timer);
  }, [paused, items.length]);

  // Detect which card is currently centered.
  const handleScroll = () => {
    const container = containerRef.current;

    if (!container || isScrollingRef.current) return;

    const containerCenter =
      container.scrollLeft + container.clientWidth / 2;

    let nearestIndex = 0;
    let nearestDistance = Infinity;

    cardRefs.current.forEach((card, index) => {
      if (!card) return;

      const cardCenter =
        card.offsetLeft + card.offsetWidth / 2;

      const distance = Math.abs(
        containerCenter - cardCenter
      );

      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });

    setActiveIndex((current) =>
      current === nearestIndex ? current : nearestIndex
    );
  };

  // Pause auto-scroll while the user interacts.
  const pauseCarousel = () => setPaused(true);
  const resumeCarousel = () => setPaused(false);

  if (!items.length) return null;

  return (
    <div
      className="w-full"
      onMouseEnter={pauseCarousel}
      onMouseLeave={resumeCarousel}
      onFocus={pauseCarousel}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          resumeCarousel();
        }
      }}
      onTouchStart={pauseCarousel}
      onTouchEnd={() => {
        window.setTimeout(resumeCarousel, 2500);
      }}
    >
      {/* Services cards */}
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="
          flex items-center gap-5 lg:gap-7
          overflow-x-auto overflow-y-hidden
          snap-x snap-mandatory
          scroll-smooth
          scrollbar-hide
          py-2
        "
        style={{
          scrollPaddingInline: '1rem',
        }}
        aria-label="Featured services carousel"
      >
        {items.map((service, index) => {
          const isActive = activeIndex === index;

          const title = service.title || service.name || '';

          const description =
            service.shortDescription ||
            service.excerpt ||
            service.description ||
            '';

          const image = service.img;

          const serviceUrl =
            service.href ||
            `/services/${service.slug}/`;

          return (
            <article
              key={service.slug || index}
              ref={(element) => {
                cardRefs.current[index] = element;
              }}
              className={`
                group relative flex flex-shrink-0
                flex-col overflow-hidden
                snap-center
                h-[390px] sm:h-[420px]
                w-[86%] sm:w-[48%] lg:w-[31.5%]
                rounded-2xl
                transition-colors duration-300
                ${
                  isActive
                    ? 'border-2 border-[#385168] bg-[#0C2942]'
                    : 'border border-[#385168] bg-[#0C2942]'
                }
              `}
            >
              {/* ACTIVE CARD: TEXT FIRST */}
              {isActive && (
                <>
                  <div className="flex min-h-0 flex-1 flex-col p-4 sm:p-5">
                    <h3 className="text-lg font-semibold leading-snug text-white sm:text-xl">
                      {title}
                    </h3>

                    <div className="mt-3 h-px w-full shrink-0 bg-white/30" />

                    <p
                      className="mt-3 text-[16px] leading-6 text-white/90"
                      style={{
                        display: '-webkit-box',
                        WebkitBoxOrient: 'vertical',
                        WebkitLineClamp: 4,
                        overflow: 'hidden',
                      }}
                    >
                      {typeof description === 'string'
                        ? description
                        : ''}
                    </p>

                    <a
  href={serviceUrl}
  className="mt-auto inline-flex w-fit items-center gap-1.5 pt-2 text-sm font-semibold text-teal group-hover:text-teal-hover"
>
  Learn More
  <ArrowRight
    className="h-4 w-4 transition-transform group-hover:translate-x-1"
    aria-hidden
  />
</a>
                  </div>

                  <div className="h-[165px] w-full shrink-0 overflow-hidden sm:h-[180px]">
                    {image ? (
                      <img
                        src={image}
                        alt={title}
                        loading="lazy"
                        className="
                          h-full w-full object-cover object-center
                          transition-transform duration-500
                          group-hover:scale-105
                        "
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-[#0C2942]">
                        <span className="text-3xl text-[#39B8CC]">
                          ✦
                        </span>
                      </div>
                    )}
                  </div>
                </>
              )}

              {/* SIDE CARDS: IMAGE FIRST */}
              {!isActive && (
                <>
                  <div className="h-[165px] w-full shrink-0 overflow-hidden sm:h-[200px]">
                    {image ? (
                      <img
                        src={image}
                        alt={title}
                        loading="lazy"
                        className="
                          h-full w-full object-cover object-center
                          transition-transform duration-500
                          group-hover:scale-105
                        "
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-[#153650]">
                        <span className="text-3xl text-[#39B8CC]">
                          ✦
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex min-h-0 flex-1 flex-col p-4 sm:p-5">
                    <h3 className="text-lg font-semibold leading-snug text-white sm:text-xl">
                      {title}
                    </h3>

                    <div className="mt-3 h-px w-full shrink-0 bg-[#385168]" />

                    <p
                      className="mt-3 text-[16px] leading-6 text-slate-300"
                      style={{
                        display: '-webkit-box',
                        WebkitBoxOrient: 'vertical',
                        WebkitLineClamp: 4,
                        overflow: 'hidden',
                      }}
                    >
                      {typeof description === 'string'
                        ? description
                        : ''}
                    </p>

                  <a
  href={serviceUrl}
  className="mt-auto inline-flex w-fit items-center gap-1.5 pt-2 text-sm font-semibold text-teal group-hover:text-teal-hover"
>
  Learn More
  <ArrowRight
    className="h-4 w-4 transition-transform group-hover:translate-x-1"
    aria-hidden
  />
</a>
                  </div>
                </>
              )}
            </article>
          );
        })}
      </div>

      {/* CLICKABLE PAGINATION BULLETS */}
      {items.length > 1 && (
        <div
          className="mt-7 flex items-center justify-center gap-2.5"
          aria-label="Services carousel pagination"
        >
          {items.map((service, index) => (
            <button
              key={service.slug || index}
              type="button"
              onClick={() => scrollToCard(index)}
              aria-label={`Show service ${index + 1}: ${
                service.title || service.name
              }`}
              aria-current={
                activeIndex === index ? 'true' : undefined
              }
              className={`
                h-2.5 rounded-full
                transition-all duration-300
                focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#39B8CC]
                ${
                  activeIndex === index
                    ? 'w-8 bg-[#39B8CC]'
                    : 'w-2.5 bg-slate-500 hover:bg-slate-300'
                }
              `}
            />
          ))}
        </div>
      )}
    </div>
  );
}
