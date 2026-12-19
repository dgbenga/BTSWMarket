"use client";

import * as React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { Quote } from "lucide-react";
import { StarRating } from "@/components/atoms/star-rating";
import "swiper/css";
import "swiper/css/pagination";

const TESTIMONIALS = [
  {
    name: "Mrs. Adeola Ogunleye",
    role: "Principal, Greensprings STEM Academy",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80",
    quote:
      "We rented 12 binocular microscopes and titration sets for our senior biology and chemistry exams. Booking online without upfront payment made school board approval effortless.",
  },
  {
    name: "Mr. Tunde Balogun",
    role: "Head of Science, Crestview High School",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80",
    quote:
      "Our robotics club went from zero hardware to building autonomous line-following bots in two weeks. Every sensor arrived labeled, tested, and ready for class.",
  },
  {
    name: "Dr. Claire Bennett",
    role: "STEM Lab Coordinator, London",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80",
    quote:
      "Having transparent GBP, USD, and NGN pricing plus direct chat with verified suppliers saved our procurement team weeks of back-and-forth emails.",
  },
];

export function TestimonialCarousel() {
  return (
    <section className="bg-surface-dark py-20 text-on-dark lg:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Don&apos;t just take our word for it
          </h2>
          <p className="mt-3 text-base text-on-dark-muted">
            See what school principals, science teachers, and STEM coordinators say about
            BTSW Marketplace.
          </p>
        </div>

        <div className="btsw-testimonial-swiper mx-auto mt-12 max-w-3xl">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            className="pb-14"
          >
            {TESTIMONIALS.map((t) => (
              <SwiperSlide key={t.name}>
                <div className="rounded-2xl bg-background p-8 text-center text-foreground sm:p-10">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-primary-soft text-primary">
                    <Quote className="h-5 w-5" />
                  </div>
                  <p className="mt-6 text-base leading-relaxed text-secondary-foreground sm:text-lg">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-6 flex justify-center">
                    <StarRating rating={t.rating} />
                  </div>
                  <div className="mt-5 flex flex-col items-center">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="h-14 w-14 rounded-full border-2 border-primary/30 object-cover"
                    />
                    <p className="mt-3 font-display text-base font-bold text-foreground">
                      {t.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <style jsx global>{`
        .btsw-testimonial-swiper .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.35);
          opacity: 1;
          transition: all 300ms ease-out;
        }
        .btsw-testimonial-swiper .swiper-pagination-bullet-active {
          width: 28px;
          border-radius: 6px;
          background: var(--primary);
        }
      `}</style>
    </section>
  );
}
