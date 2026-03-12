const API = "http://localhost:5000";

async function order(item, price) {

  const quantity = prompt("Enter quantity");

  if (!quantity) {
    alert("Please enter quantity");
    return;
  }

  try {

    const res = await fetch(API + "/api/order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        item: item,
        quantity: Number(quantity),
        price: price
      })
    });

    const data = await res.json();

    alert(data.message || "Order placed successfully");

  } catch (error) {

    console.error(error);
    alert("Error placing order");

  }
}