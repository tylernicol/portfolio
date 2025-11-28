"use client";
import styles from ""
import Image, { StaticImageData } from "next/image";

interface CardProps {
  children: React.ReactNode;
  imageUrl: string | StaticImageData;
  cardTitle: string;
}

export default function Card({ children, imageUrl, cardTitle }: CardProps) {
  return (
    <div className="Card">
      <Image src={imageUrl} alt={cardTitle} width={300} height={200} />
      <h2>{cardTitle}</h2>
      {children}
    </div>
  );
}
