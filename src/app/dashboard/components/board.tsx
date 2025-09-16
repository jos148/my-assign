"use client"

import React from "react";
import { Card, CardContent } from "@/components/ui/card"; 
import { Button } from "@/components/ui/button";

export function ImageCard() {
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
        <Card className="bg-[url('/minecraft.jpg')] bg-cover bg-center text-white h-75 relative overflow-hidden">
          <div className="absolute inset-0 bg-black/40 z-0" />
          <CardContent className="relative z-10 flex items-center justify-center h-full">
            <h1 className="text-2xl font-bold">Welcome</h1>
          </CardContent>
          <CardContent>
            <h2 className="text-2xl font-bold">Welcome</h2>
            <div className="flex">
              <p className="mr-2">
                Explore the world of Minecraft with our curated content.
              </p>
              <Button
                variant="outline"
                className="ml-auto text-black dark:text-white dark:bg-black"
              >
                Get Started
              </Button>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-[url('/render.jpg')] bg-cover bg-center text-white h-75 relative overflow-hidden">
          <div className="absolute inset-0 bg-black/40 z-0" />
          <CardContent className="relative z-10 flex items-center justify-center h-full">
            <h2 className="text-2xl font-bold">Welcome</h2>
          </CardContent>
          <CardContent>
            <h2 className="text-2xl font-bold">Welcome</h2>
            <div className="flex">
              <p className="mr-2">
                Dive into stunning 3D renders and animations created by our
                community.
              </p>
              <Button variant="outline" className="ml-auto text-black dark:text-white dark:bg-black">
                Get Started
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
