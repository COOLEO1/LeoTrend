// Pexels background
fetch("https://api.pexels.com/v1/search?query=technology&orientation=landscape&size=large", {
  headers: {
    Authorization: "NxueYMHP5pJVc8vP4BcrVkGMHzhezeQZlxhjPO5PGRBjoxtMIefhCCAD"
  }
})
.then(res => res.json())
.then(data => {
  const bg = data.photos[0].src.landscape;
  document.body.style.backgroundImage = `url(${bg})`;
});

// Manual product search
function searchProduct() {
  const query = document.getElementById("searchBox").value.toLowerCase();
  const products = {
    "iphone 14 pro": {
      specs: "6.1-inch OLED, A16 Bionic, 48MP camera",
      price: "$999",
      reviews: "Top-tier performance, excellent camera"
    },
    "galaxy s23": {
      specs: "6.1-inch AMOLED, Snapdragon 8 Gen 2, 50MP camera",
      price: "$799",
      reviews: "Great display, solid battery life"
    }
  };

  const match = products[query];
  if (match) {
    document.getElementById("result").innerHTML = `
      <h2>${query.toUpperCase()}</h2>
      <p><strong>Specs:</strong> ${match.specs}</p>
      <p><strong>Price:</strong> ${match.price}</p>
      <p><strong>Reviews:</strong> ${match.reviews}</p>
    `;
  } else {
    document.getElementById("result").innerHTML = "Product not found.";
  }
}
