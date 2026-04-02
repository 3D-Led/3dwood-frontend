import { supabase } from "@/lib/http/client";
import { BannerDto } from "@/types/BannerDto";

export const BannerService = {
    async getAllBanners(type: string): Promise<BannerDto[]> {
        const { data, error } = await supabase
            .from("wood_banners")
            .select<'*', BannerDto>()
            .eq('type', type);

        if (error) throw error;

        return data ?? [];
    },
};