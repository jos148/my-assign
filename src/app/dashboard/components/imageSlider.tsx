"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { StaticImageData } from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Interface for image data
interface ImageData {
  src: string;
}

// Image data array
const imagesOne: ImageData[] = [
  {
    src: "/alek.jpg",
  },
  {
    src: "/bran.jpg",
  },
  {
    src: "/forl.jpg",
  },
  {
    src: "/krist.jpg",
  },
  {
    src: "/venti.jpg",
  },
  {
    src: "/zoha.jpg",
  },
];

const images: ImageData[] = [
  {
    src: "/minecraft.jpg",
  },
  {
    src: "/render.jpg",
  },
  {
    src: "/minecraft.jpg",
  },
  {
    src: "/render.jpg",
  },
];

export default function ImageSlider() {
  // State to keep track of the current image index
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  // State to determine if the image is being hovered over
  const [isHovered, setIsHovered] = useState<boolean>(false);

  // Function to show the previous slide
  const prevSlide = (): void => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + images.length) % images.length
    );
  };

  // Function to show the next slide
  const nextSlide = (): void => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  // useEffect hook to handle automatic slide transition
  useEffect(() => {
    // Start interval for automatic slide change if not hovered
    if (!isHovered) {
      const interval = setInterval(() => {
        nextSlide();
      }, 3000);

      // Cleanup the interval on component unmount
      return () => {
        clearInterval(interval);
      };
    }
  }, [isHovered]);

  // Handle mouse over event
  const handleMouseOver = (): void => {
    setIsHovered(true);
  };

  // Handle mouse leave event
  const handleMouseLeave = (): void => {
    setIsHovered(false);
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
      <div>
        <div
          className="relative h-[460px] mx-12 group hover:-translate-y-2"
          onMouseOver={handleMouseOver}
          onMouseLeave={handleMouseLeave}
        >
          <Image
            src={imagesOne[currentIndex].src}
            alt={`Slider Image ${currentIndex + 1}`}
            fill
            className="rounded-xl transition-all duration-500 ease-in-out cursor-pointer object-cover"
          />
        </div>
        <div className="flex justify-center mt-4">
          {imagesOne.map((_, index) => (
            <div
              key={index}
              className={`h-3 w-3 mx-1 ${
                index === currentIndex
                  ? "bg-[#beff46] rounded-xl"
                  : "bg-gray-300 rounded-xl"
              } transition-all duration-500 ease-in-out`}
            ></div>
          ))}
        </div>
      </div>
      <div>
        <div
          className="relative h-[460px] mx-12 group hover:-translate-y-2"
          onMouseOver={handleMouseOver}
          onMouseLeave={handleMouseLeave}
        >
          <Image
            src={images[currentIndex].src}
            alt={`Slider Image ${currentIndex + 1}`}
            fill
            className="rounded-xl transition-all duration-500 ease-in-out cursor-pointer object-cover"
          />
        </div>
        <button
          onClick={prevSlide}
          title="Previous Slide"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="text-gray-400 group-hover:text-white" />
        </button>
        <button onClick={nextSlide} title="Next Slide" aria-label="Next Slide">
          <ChevronRight className="text-gray-400 group-hover:text-white" />
        </button>
        <div className="flex justify-center mt-4">
          {images.map((_, index) => (
            <div
              key={index}
              className={`h-3 w-3 mx-1 ${
                index === currentIndex
                  ? "bg-[#beff46] rounded-xl"
                  : "bg-gray-300 rounded-xl"
              } transition-all duration-500 ease-in-out`}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}