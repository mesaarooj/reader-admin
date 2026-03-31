"use client"
import "jsvectormap/dist/css/jsvectormap.css";
import "flatpickr/dist/flatpickr.min.css";
import "@/css/satoshi.css";
import "@/css/style.css";
import React, { useContext, useEffect, useState } from "react";
import { Inter } from "next/font/google";
import { Toaster } from "react-hot-toast";
import UserContext, { UserProvider } from "@/context/UserContext";
import Loader from "@/components/common/Loader";
import Head from "next/head";

const inter = Inter({ subsets: ["latin"] });

// export const metadata = {
//   title: "Athena",
//   description: "Online book reader",
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const {isLoading}=useContext(UserContext);

  return (
    <html lang="en">
       <Head>
        <link rel="icon" href="/favicon-logo.svg" />
        <title>Athena- Admin</title>
      </Head>
      <body suppressHydrationWarning={true} className={inter.className}>
        <div className="dark:bg-boxdark-2 dark:text-bodydark">
          <UserProvider>
            <Toaster position="top-right" />
            {isLoading ? <Loader /> : children}
          </UserProvider>
        </div>
      </body>
    </html>
  );
}
