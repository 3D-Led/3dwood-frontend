import { supabase } from "@/lib/http/client";
import { Banner } from "@/types/Banner";

export const BannerService = {
    async getAllBanners(type: string): Promise<Banner[]> {
        const { data, error } = await supabase
            .from("wood_banners")
            .select<'*', Banner>()
            .eq('type', type);

        if (error) throw error;

        return data ?? [];
    },
};