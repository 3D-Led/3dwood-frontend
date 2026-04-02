import {ProductsDTO, ProductFullDTO} from "@/types/ProductsDTO";
import {supabase} from "@/lib/http/client";
import {CategoryDTO} from "@/types/CategoryDTO";


export const ProductService = {
    async getAll(page: number = 1) {
        const limit = 12;

        const safePage = page < 1 ? 1 : page;

        const start = (safePage - 1) * limit;
        const end = start + (limit - 1);

        console.log({ safePage, start, end });

        const { data, error, count } = await supabase
            .from('wood_product')
            .select('*', { count: 'exact' })
            .range(start, end);

        if (error) throw error;

        return {
            products: data ?? [],
            total: count ?? 0,
            totalPages: Math.ceil((count ?? 0) / limit),
            page: safePage
        };
    },
    async getProductsCategory(category: string ): Promise<ProductsDTO[]> {
          const { data, error } = await supabase
              .from('vw_products_with_category')
              .select("*")
              .eq("category_name", category);
        if (error) throw error;
        return data ?? [];
    },

    async getById(id: number): Promise<ProductFullDTO | null>{
       const { data, error } = await supabase
           .from('vw_products_full')
           .select('*')
           .eq('id', id)
           .single();

       if (error) throw error

       return data;

    },
}