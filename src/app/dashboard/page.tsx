"use client"
import { ImageCard } from "./components/board";
import Generate from "./components/generate";
import { PaginationDemo } from "./components/nextprevious";

export default function DashboardPage() {
  return (
    <div>
      <ImageCard />
      <div className="ml-300">
        <PaginationDemo />
      </div>
      <Generate />
    </div>
  );
}