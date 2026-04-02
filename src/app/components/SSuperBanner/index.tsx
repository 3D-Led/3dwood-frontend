"use client";

import { useEffect, useState } from "react";
import { BannerService } from "@/services/bannerService";
import Link from "next/link";
import {BannerDto} from "@/types/BannerDto";


export default function ProductRelations({ type }: { type: string }) {
  const [banner, setBanners] = useState<BannerDto>();


  useEffect(() => {
    BannerService.getAllBanners(type)
      .then((response) => {
        setBanners(response[0]);
      })
      .catch((error) => {
        console.log("Erro ao carregar o banner: " + error);
      });
  }, [type]);

  if (!banner) return null;

  return (
    <div className="w-full h-[400px] mt-12 flex items-center justify-center overflow-hidden">
      <Link href="">
        <img
          src={banner.img_url}
          alt="Banner"
          className="max-w-full max-h-full object-contain"
        />
      </Link>
    </div>
  );
}
