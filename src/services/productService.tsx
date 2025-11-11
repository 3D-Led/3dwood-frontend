import axios from "axios";

export const axiosInstace = axios.create({
    baseURL:`${process.env.NEXT_PUBLIC_API_BASE_URL}/products`
})

export class ProductService{

    getAll(page = 0, numbersItems = 12){
        return axiosInstace.get("", { 
            params: { page, numbersItems } 
        });
    }

    getProductsLaunch(){
        return axiosInstace.get("/launch")
    }
    getProductsCategory(category: string){
        return axiosInstace.get(`/category?category=${category}`)
    }
    getById(id: number){
        return axiosInstace.get(`/${id}`);
    }

}