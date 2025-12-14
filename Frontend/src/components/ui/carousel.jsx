"use client";

import * as React from "react";
import useEmblaCarousel from "embla-carousel-react";

import { cn } from "@/lib/utils";
import { MoveLeft, MoveRight } from "lucide-react";

const CarouselContext = React.createContext(null);

export function useCarousel() {
  const context = React.useContext(CarouselContext);

  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />");
  }
  return context;
}

export function Carousel({
  orientation = "horizontal",
  opts,
  setApi,
  className,
  children,
  ...props
}) {
  const [carouselRef, api] = useEmblaCarousel(
    {
      ...opts,
      axis: orientation === "horizontal" ? "x" : "y",
    },
    props.plugins
  );

  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [scrollSnaps, setScrollSnaps] = React.useState([]);

  React.useEffect(() => {
    if (!api) return;

    setScrollSnaps(api.scrollSnapList());

    api.on("select", () => {
      setSelectedIndex(api.selectedScrollSnap());
    });

    if (setApi) setApi(api);
  }, [api]);

  return (
    <CarouselContext.Provider
      value={{
        api,
        orientation,
        selectedIndex,
        scrollSnaps,
      }}
    >
      <div
        ref={carouselRef}
        className={cn("overflow-hidden", className)}
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  );
}

export const CarouselContent = React.forwardRef(
  ({ className, orientation = "horizontal", ...props }, ref) => {
    const { api } = useCarousel();

    return (
      <div
        ref={ref}
        className={cn(
          "flex",
          orientation === "horizontal" ? "touch-pan-y" : "flex-col touch-pan-x",
          className
        )}
        {...props}
      />
    );
  }
);
CarouselContent.displayName = "CarouselContent";

export const CarouselItem = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn("min-w-0 shrink-0 grow-0 basis-full", className)}
      {...props}
    />
  );
});
CarouselItem.displayName = "CarouselItem";

export function CarouselPrevious({ className, ...props }) {
  const { api, orientation } = useCarousel();

  return (
    <button
      onClick={() => api?.scrollPrev()}
      className={cn(
        "absolute z-20 rounded-full ",
        orientation === "horizontal"
          ? "left-90 top-126 -translate-y-1/3"
          : "top-2 left-1/2 -translate-x-1/2",
        className
      )}
      {...props}
    >
      <MoveLeft size={22} className="text-gray-700" />
    </button>
  );
}

export function CarouselNext({ className, ...props }) {
  const { api, orientation } = useCarousel();

  return (
    <button
      onClick={() => api?.scrollNext()}
      className={cn(
        "absolute z-20 rounded-full",
        orientation === "horizontal"
          ? "right-80 top-125 -translate-y-1"
          : "bottom-2 left-1/2 -translate-x-1/2",
        className
      )}
      {...props}
    >
      <MoveRight size={22} className="text-gray-700" />
    </button>
  );
}
