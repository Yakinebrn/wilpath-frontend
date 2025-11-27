import { FaTrashAlt } from "react-icons/fa";

const cartProducts = [
  {
    productId: 1,
    name: "HIKING JACKET WOMEN'S",
    size: "M",
    color: "Black",
    quantity: 1,
    price: 300,
    image: "https://picsum.photos/200/300",
  },
  {
    productId: 2,
    name: "HIKING PANT WOMEN'S",
    size: 38,
    color: "Beige",
    quantity: 1,
    price: 150,
    image: "https://picsum.photos/200/300",
  },
];
const CartContents = () => {
  return (
    <div>
      {cartProducts.map((product, index) => (
        <div
          key={index}
          className="flex items-start justify-between py-4 border-b"
        >
          <div className="flex items-start">
            <img
              src={product.image}
              alt={product.name}
              className="w-20 h-24 object-cover mr-4 rounded"
            />
            <div>
              <h3>{product.name}</h3>
              <p className="text-sm text-[#76787d]">
                size: {product.size} | color: {product.color}
              </p>
              <div className="flex items-center mt-2">
                <button className="border rounded px-2 py-1 text-xl font-medium cursor-pointer">
                  -
                </button>
                <span className="mx-4">{product.quantity}</span>
                <button className="border rounded px-2 py-1 text-xl font-medium cursor-pointer">
                  +
                </button>
              </div>
            </div>
          </div>
          <div>
            <p>${product.price.toLocaleString()}</p>
            <button>
              <FaTrashAlt className="h-6 w-6 mt-2 text-red-600" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CartContents;
