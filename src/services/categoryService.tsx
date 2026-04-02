import {supabase} from "@/lib/http/client";
import {CategoryDTO} from "@/types/CategoryDTO";

export const CategoryService = {
    async getAllCategory():Promise<CategoryDTO[]> {
            const { data, error } = await supabase
                .from("wood_category")
                .select<'*', CategoryDTO>()

            if (error) throw error;

            return data ?? [];
    }
};