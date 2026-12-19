function Orders() {

  const orders = [
    {
      id: 1,
      total: 153000,
      date: "02-07-2026",
    },
  ];

  return (
    <div>
      <h1>Order History</h1>

      {orders.map((order) => (
        <div key={order.id}>
          <h3>
            Order #{order.id}
          </h3>

          <p>
            ₹{order.total}
          </p>

          <p>
            {order.date}
          </p>
        </div>
      ))}
    </div>
  );
}

export default Orders;