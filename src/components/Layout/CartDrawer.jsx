import { IoMdClose } from "react-icons/io";
import CartContents from "../Cart/CartContents";
import { useNavigate } from "react-router-dom";

const CartDrawer = ({ drawerOpen, toggleCartDrawer }) => {
  const navigate = useNavigate();
  const handleCheckout = () => {
    toggleCartDrawer();
    navigate("/checkout")
  };
  return (
    <div
      className={`fixed top-0 right-0 w-3/4 sm:w-1/2 md:w-[30rem] h-full bg-white shadow-lg transform transition-transform duration-300 flex flex-col z-50 ${
        drawerOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      {/* close button for the cart  */}
      <div className="flex justify-end p-4">
        <button onClick={toggleCartDrawer}>
          <IoMdClose className="h-6 w-6 text-black cursor-pointer" />
        </button>
      </div>
      {/* cart contents */}
      <div className="flex-grow p-4 overflow-y-auto">
        <h2 className="text-xl font-semibold mb-4">My Cart</h2>
        {/* compo for the cart contents */}
        <CartContents />
      </div>
      {/* checkout button */}
      <div className="p-4 bg-white sticky bottom-0">
        <button
          onClick={handleCheckout}
          className="w-full bg-black text-white py-3 rounded-lg hover:bg-[#242826] transition cursor-pointer"
        >
          Continue to Checkout
        </button>
        <p className="text-sm tracking-tighter text-[#76787d] mt-2 text-center">
          Shipping, Taxes and Discount Codes Calculated at Checkout.
        </p>
      </div>
    </div>
  );
};

export default CartDrawer;
