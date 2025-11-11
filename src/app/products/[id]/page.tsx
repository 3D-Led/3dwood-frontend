'use client';

import React, { use, useEffect, useState } from "react";
import { ProductService } from "@/services/productService";
import Header from "@/app/components/header";
import Footer from "@/app/components/footer";
import SProductRelations from "@/app/components/SProductRelations";

interface ProductVariation {
  id: number;
  description: string;
  color: string;
  sku: number;
  ean: number;
  size: string;
  listImgs: string[];
}

interface Product {
  id: number;
  name: string;
  imgUrl: string;
  categoryName: string;
  variations: ProductVariation[];
}

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedVariation, setSelectedVariation] = useState<ProductVariation | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  const productService = new ProductService();

  useEffect(() => {
    productService.getById(Number(id))
      .then((response) => {
        const prod = response.data;
        setProduct(prod);
        if (prod.variations?.length > 0) {
          setSelectedVariation(prod.variations[0]); // Seleciona a primeira variação por padrão
        }
      })
      .catch((error) => {
        console.error("Erro ao carregar produto: ", error);
      });
  }, [id]);

  if (!product) {
    return (
      <>
        <Header />
        <div className="flex justify-center items-center min-h-screen">
          <p>Carregando produto...</p>
        </div>
        <Footer />
      </>
    );
  }

  const images = selectedVariation?.listImgs?.length
    ? selectedVariation.listImgs
    : [product.imgUrl];

  const formatStringWithLineBreaksHTML = (input?: string): string =>
    input ? input.split(";").map(p => p.trim()).join("<br />") : "";

  return (
    <>
      <Header />
      <div className="min-h-screen w-full flex flex-col items-center px-4 py-8 bg-gray-50">
        {/* Título */}
        <div className="w-full max-w-5xl mb-8 text-center">
          <h1 className="text-3xl font-semibold text-[#96886E] font-roboto">
            {product.name}
          </h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 w-full max-w-5xl bg-white p-6 rounded-lg shadow-md">
          {/* Imagem principal + miniaturas */}
          <div className="flex flex-col items-center gap-4 w-full lg:w-1/2">
            <div className="w-full cursor-pointer" onClick={() => { setCurrentImgIndex(0); setIsModalOpen(true); }}>
              <img
                src={images[currentImgIndex]}
                alt={product.name}
                className="w-full h-[500px] object-contain rounded-md"
              />
            </div>

            <div className="flex gap-2 overflow-x-auto w-full">
              {images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`Miniatura ${index}`}
                  className={`h-20 w-20 object-cover rounded cursor-pointer border ${index === currentImgIndex ? "border-black" : "border-gray-200"}`}
                  onClick={() => setCurrentImgIndex(index)}
                />
              ))}
            </div>
          </div>

          {/* Informações */}
          <div className="flex flex-col gap-4 w-full lg:w-1/2">
            {/* Seletor de cor */}
            {product.variations.length > 1 && (
              <div>
                <h2 className="text-xl font-semibold mb-2 text-gray-800">Cores disponíveis</h2>
                <div className="flex gap-3 flex-wrap">
                  {product.variations.map((v) => (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVariation(v)}
                      className={`px-4 py-2 rounded border font-medium transition-all 
                        ${selectedVariation?.id === v.id
                          ? "bg-[#96886E] text-white border-[#96886E]"
                          : "bg-white text-gray-800 border-gray-300 hover:bg-gray-100"}`}
                    >
                      {v.color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Código */}
            <div>
              <h2 className="text-xl font-semibold mb-2 text-gray-800">Código</h2>
              <p className="text-gray-600">{selectedVariation?.sku || "-"}</p>
            </div>

            {/* Descrição */}
            <div>
              <h2 className="text-xl font-semibold mb-2 text-gray-800">Descrição</h2>
              <p
                className="text-gray-600"
                dangerouslySetInnerHTML={{
                  __html: formatStringWithLineBreaksHTML(selectedVariation?.description),
                }}
              />
            </div>

            {/* EAN */}
            <div>
              <h2 className="text-xl font-semibold mb-2 text-gray-800">EAN</h2>
              <p className="text-gray-600">{selectedVariation?.ean || "-"}</p>
            </div>

            {/* Tamanho */}
            <div>
              <h2 className="text-xl font-semibold mb-2 text-gray-800">Tamanho</h2>
              <p
                className="text-gray-600"
                dangerouslySetInnerHTML={{
                  __html: formatStringWithLineBreaksHTML(selectedVariation?.size),
                }}
              />
            </div>
          </div>
        </div>

        {/* Produtos relacionados */}
        {product.categoryName && <SProductRelations category={product.categoryName} />}
      </div>

      <Footer />

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80">
          <div className="relative w-full max-w-4xl p-4">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-2 right-2 text-white text-2xl font-bold">
              &times;
            </button>

            <img
              src={images[currentImgIndex]}
              alt={`Imagem ${currentImgIndex}`}
              className="w-full h-[500px] object-contain rounded"
            />

            <div className="flex justify-between mt-4 text-white">
              <button
                onClick={() =>
                  setCurrentImgIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
                }
                className="text-3xl px-4"
              >
                &#8592;
              </button>
              <button
                onClick={() =>
                  setCurrentImgIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
                }
                className="text-3xl px-4"
              >
                &#8594;
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

