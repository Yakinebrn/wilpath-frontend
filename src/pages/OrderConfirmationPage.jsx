const checkout = {
  _id: "25361",
  createdAt: new Date(),
  checkoutItems: [
    {
      productId: "1",
      name: "AlpineShield Pant",
      color: "Black",
      size: "38",
      price: 250,
      quantity: 1,
      image: "https://picsum.photos/150?random=1",
    },
    {
      productId: "2",
      name: "StormWalker Boots",
      color: "Beige",
      size: "40",
      price: 520,
      quantity: 1,
      image: "https://picsum.photos/150?random=2",
    },
  ],
  shippingAddress: {
    address: "gomycode val d'hydra",
    city: "Algiers",
    country: "Algeria",
  },
};

const OrderConfirmationPage = () => {
  const calculateEstimatedDelivery = (createdAt) => {
    const orderDate = new Date(createdAt);
    orderDate.setDate(orderDate.getDate() + 10); // adding 10days to the order date
    return orderDate.toLocaleDateString();
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white">
      <h1 className="text-4xl font-bold text-center text-emerald-700 mb-8">
        Thank You for Your Order !
      </h1>
      {checkout && (
        <div className="p-6 rounded-lg border">
          <div className="flex justify-between mb-20">
            <div>
              <h2 className="text-xl font-semibold">
                Order ID: {checkout._id}
              </h2>
              <p className="text-[#76787d]">
                Order date: {new Date(checkout.createdAt).toLocaleDateString()}
              </p>
            </div>
            <div>
              <p className="text-emerald-700 text-sm">
                Estimated Delivery:{" "}
                {calculateEstimatedDelivery(checkout.createdAt)}
              </p>
            </div>
          </div>
          {/* ordered items */}
          <div className="mb-20">
            {checkout.checkoutItems.map((items) => (
              <div key={items.productId} className="flex items-center mb-4">
                <img
                  src={items.image}
                  alt={items.name}
                  className="w-16 h-16 object-cover rounded-md mr-4"
                />
                <div>
                    <h4 className="text-md font-semibold">{items.name}</h4>
                    <p className="text-sm text-[#76787d]">
                        {items.color} | {items.size}
                    </p>
                </div>
                <div className="ml-auto text-right">
                    <p className="text-md">${items.price}</p>
                    <p className="text-sm text-[#76787d]">Qty: {items.quantity}</p>
                </div>
              </div>
            ))}
          </div>
          {/* payement and delivery info */}
          <div className="grid grid-cols-2 gap-8">
            <div>
                <h4 className="text-lg font-semibold mb-2">Payment</h4>
                <p className="text-[#4b4f52]">Cash on Delivery</p>
            </div>
            <div>
                <h4 className="text-lg font-semibold mb-2">Delivery</h4>
                <p className="text-[#4b4f52]">{checkout.shippingAddress.city}, {" "}
                    {checkout.shippingAddress.country}
                </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderConfirmationPage;
