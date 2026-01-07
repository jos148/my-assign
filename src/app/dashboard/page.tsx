"use client"
import { ImageCard } from "./components/board";
import Generate from "./components/generate";
import ImageSlider from "./components/imageSlider";
import { PaginationDemo } from "./components/nextprevious";

export default function DashboardPage() {
  return (
    <div>
      <ImageCard />
      {/*<ImageSlider />*/}
      <div className="ml-300">
        <PaginationDemo />
      </div>
      <Generate />
    </div>
  );
}