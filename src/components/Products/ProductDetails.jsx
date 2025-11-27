import { useEffect, useState } from "react";
import { toast } from "sonner";
import ProductGrid from "./ProductGrid";

const selectedProduct = {
  name: "GlacierCore Jacket",
  price: 350,
  description:
    "Engineered for harsh alpine conditions, the GlacierCore Jacket delivers lightweight warmth, weatherproof protection, and all-day comfort for every mountain mission.",

  sizes: ["S", "M", "L", "XL"],
  colors: ["Black", "Gray", "Blue"],
  images: [
    {
      url: "https://picsum.photos/500/500?random=1",
      altText: "GlacierCore Jacket 1",
    },
    {
      url: "https://picsum.photos/500/500?random=2",
      altText: "GlacierCore Jacket 2",
    },
  ],
};

const similarProducts = [
  {
    _id: 1,
    name: "Product 1", 
    price: 100, 
    images: [{ url: "https://picsum.photos/500/500?random=3"}]
  }, 
  {
    _id: 2,
    name: "Product 2", 
    price: 100, 
    images: [{ url: "https://picsum.photos/500/500?random=4"}]
  }, 
  {
    _id: 3,
    name: "Product 3", 
    price: 100, 
    images: [{ url: "https://picsum.photos/500/500?random=4"}]
  }, 
  {
    _id: 4,
    name: "Product 4", 
    price: 100, 
    images: [{ url: "https://picsum.photos/500/500?random=5"}]
  }, 
]

const ProductDetails = () => {
  const [mainImage, setMainImage] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);

  useEffect(() => {
    if (selectedProduct?.images.length > 0) {
      setMainImage(selectedProduct.images[0].url);
    }
  }, [selectedProduct]);

  const handleQuantityChange = (action) => {
    if (action === "plus") setQuantity((prev) => prev + 1);
    if (action === "minus" && quantity > 1) setQuantity((prev) => prev - 1);
  };

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      toast.error("Please select a size and a color before adding to cart.", {
        duration: 1000,
      });
      return;
    }
    setIsButtonDisabled(true);

    setTimeout(() => {
      toast.success("Product added to cart!", {
        duration: 1000,
      });
      setIsButtonDisabled(false);
    }, 500);
  };

  return (
    <div className="p-6">
      <div className="max-w-6xl mx-auto bg-white p-8 rounded-lg">
        <div className="flex flex-col md:flex-row">
          {/* small images in the left */}
          <div className="hidden md:flex flex-col space-y-4 mr-6">
            {selectedProduct.images.map((image, index) => (
              <img
                key={index}
                src={image.url}
                alt={image.altText || `Thumbnail ${index}`}
                className={`w-20 h-20 object-cover rounded-lg cursor-pointer border ${
                  mainImage === image.url ? "border-black" : "border-[#a6acb0]"
                }`}
                onClick={() => setMainImage(image.url)}
              />
            ))}
          </div>
          {/* the main image */}
          <div className="md:w-1/2">
            <div className="mb-4">
              <img
                src={mainImage}
                alt="The Product"
                className="w-full h-auto object-cover rounded-lg"
              />
            </div>
          </div>
          {/* for small devices */}
          <div className="md:hidden flex overscroll-x-scroll space-x-4 mb-4">
            {selectedProduct.images.map((image, index) => (
              <img
                key={index}
                src={image.url}
                alt={image.altText || `Thumbnail ${index}`}
                className={`w-20 h-20 object-cover rounded-lg cursor-pointer border ${
                  mainImage === image.url ? "border-black" : "border-[#a6acb0]"
                }`}
                onClick={() => setMainImage(image.url)}
              />
            ))}
          </div>

          {/* right section */}
          <div className="md:w-1/2 md:ml-10">
            <h1 className="text-2xl md:text-3xl font-semibold mb-2">
              {selectedProduct.name}
            </h1>

            <p className="text-xl text-black mb-2">$ {selectedProduct.price}</p>
            <p className="text-[#4b4f52] mb-4">{selectedProduct.description}</p>

            <div className="mb-4">
              <p className="text-black">Color:</p>
              <div className="flex gap-2 mt-2">
                {selectedProduct.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-8 h-8 rounded-full border cursor-pointer ${
                      selectedColor === color
                        ? "border-4 border-black"
                        : "border-[#a6acb0]"
                    }`}
                    style={{
                      backgroundColor: color.toLocaleLowerCase(),
                      filter: "brightness(0.5)",
                    }}
                  ></button>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <p className="text-black">Size:</p>
              <div className="flex gap-2 mt-2">
                {selectedProduct.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded border cursor-pointer ${
                      selectedSize === size ? "bg-black text-white" : ""
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <p className="text-black">Quantity:</p>
              <div className="flex items-center space-x-4 mt-2">
                <button
                  onClick={() => handleQuantityChange("minus")}
                  className="px-2 py-1 border rounded text-lg cursor-pointer"
                >
                  -
                </button>
                <span className="text-lg">{quantity}</span>
                <button
                  onClick={() => handleQuantityChange("plus")}
                  className="px-2 py-1 border rounded text-lg cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={isButtonDisabled}
              className={`bg-black text-white py-2 px-6 rounded w-full mb-4 cursor-pointer ${
                isButtonDisabled
                  ? "cursor-not-allowed opacity-50"
                  : "hover:bg-[#1c1c1d]"
              }`}
            >
              {isButtonDisabled ? "Adding..." : "ADD TO CART"}
            </button>
          </div>
        </div>

        {/* u may also like */}
        <div className="mt-20">
          <h2 className="text-2xl text-center font-medium mb-4">
            You may also like 
          </h2>
          <ProductGrid products={similarProducts} />
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
