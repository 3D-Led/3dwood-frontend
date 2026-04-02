import {CategorySimpleDTO} from "@/types/CategoryDTO";

export interface ProductsDTO {
    id: number;
    img_url: string
    name: string
}
export interface ProductVariationDTO {
    id: number;
    description: string;
    color: string;
    sku: number;
    ean: number;
    listImgs: string[];
    size: string;
}

export interface ProductFullDTO extends ProductsDTO {
    variations: ProductVariationDTO[];
    categories: CategorySimpleDTO[];
}