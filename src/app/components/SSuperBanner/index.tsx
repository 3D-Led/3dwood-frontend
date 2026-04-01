"use client";

import { useEffect, useState } from "react";
import { BannerService } from "@/services/bannerService";
import Link from "next/link";
import {Banner} from "@/types/Banner";


export default function ProductRelations({ type }: { type: string }) {
  const [banners, setBanners] = useState<Banner[]>([]);


  useEffect(() => {
    BannerService.getAllBanners(type)
      .then((response) => {
        setBanners(response);
      })
      .catch((error) => {
        console.log("Erro ao carregar o banner: " + error);
      });
  }, [type]);

  if (!banners) return null;

  return (
    <div className="w-full h-[400px] mt-12 flex items-center justify-center overflow-hidden">
      <Link href="">
        <img
          src={banners[0].img_url}
          alt="Banner"
          className="max-w-full max-h-full object-contain"
        />
      </Link>
    </div>
  );
}
