"use client";

import Image, { type ImageProps } from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/components/motion/tokens";
import type { ImageAnimationId } from "@/lib/media/slots";

/*
 * An image that plays one of the ready-made animations the admin can choose
 * (Admin → the page's image picker → Animation). Only the choice is stored;
 * the motion is written here. Visitors who ask their device to reduce motion
 * always get the still image. The <img> stays the direct child of its
 * container, so the page's own image styles keep working.
 */
const MotionImage = motion.create(Image);

const IN_VIEW = { once: true, amount: 0.25 } as const;

// the few props React, next/image and framer-motion type differently are left out
type Props = Omit<ImageProps, "onAnimationStart" | "onDrag" | "onDragStart" | "onDragEnd" | "layout"> & { animation: ImageAnimationId };

export default function AnimatedImage({ animation, alt, ...image }: Props) {
  const reduce = useReducedMotion();
  if (reduce || animation === "none") return <Image alt={alt} {...image} />;

  switch (animation) {
    case "fade":
      return (
        <MotionImage alt={alt} {...image} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={IN_VIEW} transition={{ duration: 0.9, ease: EASE }} />
      );
    case "rise":
      return (
        <MotionImage
          alt={alt}
          {...image}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={IN_VIEW}
          transition={{ duration: 0.9, ease: EASE }}
        />
      );
    case "zoom":
      return (
        <MotionImage
          alt={alt}
          {...image}
          initial={{ opacity: 0, scale: 1.08 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={IN_VIEW}
          transition={{ duration: 1.4, ease: EASE }}
        />
      );
    case "float":
      return <MotionImage alt={alt} {...image} animate={{ y: [0, -10, 0] }} transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }} />;
  }
}
