const OrderManagement = () => {
  const orders = [
    {
      _id: 12312312,
      user: {
        name: "John Doe",
      },
      totalPrice: 25000,
      status: "processing",
    },
  ];

  const handleStatusChange = (orderId, status) => {
    console.log({ id: orderId, status });
  };
  return (
    <div className="overflow-x-auto shadow-md sm:rounded-lg">
      <table className="min-w-full text-left text-[#76787d]">
        <thead className="bg-gray-100 text-xsuppercase text-[#4b4f52]">
          <tr>
            <th className="py-3 px-4">Order ID</th>
            <th className="py-3 px-4">Customer</th>
            <th className="py-3 px-4">Total Price</th>
            <th className="py-3 px-4">Status</th>
            <th className="py-3 px-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.length > 0 ? (
            orders.map((order) => (
              <tr
                key={order._id}
                className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
              >
                <td className="py-4 px-4 font-medium text-black whitespace-nowrap">
                  #{order._id}
                </td>
                <td className="p-4">{order.user.name}</td>
                <td className="p-4">{order.totalPrice} DA</td>
                <td className="p-4">
                  <select
                    value={order.status}
                    onChange={(e) =>
                      handleStatusChange(order._id, e.target.value)
                    }
                    className="bg-gray-50 border border-gray-300 text-black text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                  >
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </td>
                <td className="p-4">
                  <button
                    onClick={() => handleStatusChange(order._id, "Delivered")}
                    className="bg-green-500 text-white px-4 py-2 hover:bg-green-600"
                  >
                    Mark as Delivered
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} className="p-4 text-center text-[#76787d]">
                No Orders found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default OrderManagement;
