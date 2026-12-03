"use client";

import * as React from "react";
import PictureRailGallery, { PictureRailItem } from "@/components/ui/picture-rail-gallery";
import { useLandingConfig } from "@/components/LandingProvider";

export default function ActivitiesSection() {
  const { activities } = useLandingConfig();

  const items: PictureRailItem[] = React.useMemo(
    () =>
      activities.items.map((item) => ({
        id: item.id,
        title: item.title,
        artist: item.artist,
        year: item.year,
        image: item.image,
        aspect: item.aspect,
        frame: item.frame,
        mat: item.mat,
        drop: item.drop,
        details: [item.description],
      })),
    [activities.items]
  );

  return (
    <PictureRailGallery
      items={items}
      mode="carousel"
      eyebrow={activities.eyebrow}
      heading={activities.heading}
      caption={activities.caption}
      autoplay={false}
      labels={{
        front: "Foto",
        back: "Catatan",
        close: "Tutup",
        open: "Klik bingkai untuk melihat",
      }}
      className="min-h-[100dvh] flex flex-col justify-center py-6 sm:py-8"
    />
  );
}
