"use client";

import styles from "./page.module.css";
import Image from "next/image";
import TestImage from "./images/test.jpg";
import Card from "./ui/card/card";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.intro}>
          <h1>Tyler Nicol</h1>
          <Card imageUrl={TestImage} cardTitle="ICG Design System">
            <p>This is a test</p>
          </Card>
        </div>
      </main>
    </div>
  );
}
