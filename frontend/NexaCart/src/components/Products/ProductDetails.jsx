import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import ProductGrid from "./ProductGrid";

const ProductDetails = () => {

  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [similarProducts, setSimilarProducts] = useState([]);

  const [mainImage, setMainImage] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");

  const [quantity, setQuantity] = useState(1);

  const [isButtonDisabled, setIsButtonDisabled] = useState(false);

  useEffect(() => {

    const fetchProduct = async () => {

      try {

        const response = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/products/${id}`
        );

        setProduct(response.data);

        if (response.data.images?.length) {
          setMainImage(response.data.images[0].url);
        }

        const similar = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/products/similar/${id}`
        );

        setSimilarProducts(similar.data);

      } catch (error) {
        console.log(error);
      }

    };

    fetchProduct();

  }, [id]);

  const handleQuantityChange = (action) => {

    if (action === "plus") {
      setQuantity(prev => prev + 1);
    }

    if (action === "minus" && quantity > 1) {
      setQuantity(prev => prev - 1);
    }

  };

  const handleAddToCart = () => {

    if (!selectedSize || !selectedColor) {

      toast.error("Please select size and color");

      return;
    }

    setIsButtonDisabled(true);

    setTimeout(() => {

      toast.success("Product added to cart");

      setIsButtonDisabled(false);

    }, 700);

  };

  if (!product) {

    return (

      <div className="text-center py-20">

        Loading...

      </div>

    );

  }

  return (

    <div className="min-h-screen bg-white py-14 px-5">

      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Images */}

          <div>

            <div className="flex gap-5">

              <div className="hidden md:flex flex-col gap-4">

                {product.images?.map((img, index) => (

                  <img
                    key={index}
                    src={img.url}
                    alt={img.altText}
                    onClick={() => setMainImage(img.url)}
                    className={`w-24 h-24 object-cover rounded-xl cursor-pointer border-2 ${
                      mainImage === img.url
                        ? "border-blue-950"
                        : "border-gray-300"
                    }`}
                  />

                ))}

              </div>

              <div className="flex-1">

                <img
                  src={mainImage}
                  alt={product.name}
                  className="w-full h-[550px] object-contain rounded-2xl bg-gray-100"
                />

              </div>

            </div>

          </div>

          {/* Details */}

          <div>

            <h1 className="text-5xl font-bold">

              {product.name}

            </h1>

            <div className="flex gap-4 mt-4">

              {product.discountPrice && (

                <span className="line-through text-gray-400">

                  ₹{product.price}

                </span>

              )}

              <span className="font-bold text-3xl">

                ₹{product.discountPrice || product.price}

              </span>

            </div>

            <p className="mt-6 text-gray-600">

              {product.description}

            </p>

            {/* Colors */}

            <div className="mt-8">

              <h3 className="font-semibold mb-3">

                Select Color

              </h3>

              <div className="flex gap-3">

                {product.colors?.map((color) => (

                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    style={{
                      backgroundColor: color.toLowerCase()
                    }}
                    className={`w-10 h-10 rounded-full border-4 ${
                      selectedColor === color
                        ? "border-blue-950"
                        : "border-gray-300"
                    }`}
                  />

                ))}

              </div>

            </div>

            {/* Sizes */}

            <div className="mt-8">

              <h3 className="font-semibold mb-3">

                Select Size

              </h3>

              <div className="flex gap-3 flex-wrap">

                {product.sizes?.map((size) => (

                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-5 py-2 border rounded-full ${
                      selectedSize === size
                        ? "bg-blue-950 text-white"
                        : ""
                    }`}
                  >

                    {size}

                  </button>

                ))}

              </div>

            </div>

            {/* Quantity */}

            <div className="mt-8">

              <h3 className="font-semibold mb-3">

                Quantity

              </h3>

              <div className="flex items-center border rounded-full w-fit">

                <button
                  onClick={() => handleQuantityChange("minus")}
                  className="px-4 py-2"
                >
                  -
                </button>

                <span className="px-5">

                  {quantity}

                </span>

                <button
                  onClick={() => handleQuantityChange("plus")}
                  className="px-4 py-2"
                >
                  +
                </button>

              </div>

            </div>

            <button
              onClick={handleAddToCart}
              disabled={isButtonDisabled}
              className={`w-full mt-8 py-4 rounded-full text-white ${
                isButtonDisabled
                  ? "bg-gray-400"
                  : "bg-blue-950 hover:bg-blue-800"
              }`}
            >

              {isButtonDisabled
                ? "ADDING..."
                : "ADD TO CART"}

            </button>

          </div>

        </div>

        <div className="mt-20">

          <h2 className="text-3xl font-bold text-center mb-10">

            You May Also Like

          </h2>

          <ProductGrid products={similarProducts} />

        </div>

      </div>

    </div>

  );

};

export default ProductDetails;