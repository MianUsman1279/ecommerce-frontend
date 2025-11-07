import React from "react";

const RelatedProducts = () => {
  const related = [
    {
      id: 2,
      name: "Black Denim Jeans",
      price: 3299,
      image: "https://images.unsplash.com/photo-1583744607440-4b81cb39dba7",
    },
    {
      id: 3,
      name: "White Cotton T-Shirt",
      price: 1499,
      image: "https://images.unsplash.com/photo-1585386959984-a4155223164e",
    },
    {
      id: 4,
      name: "Slim Fit Grey Jeans",
      price: 3599,
      image: "https://images.unsplash.com/photo-1618354691453-3b5a94f2f5d3",
    },
  ];

  return (
    <div className="container my-5">
      <h3 className="fw-bold mb-4">Related Products</h3>
      <div className="row">
        {related.map((item) => (
          <div key={item.id} className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm border-0">
              <img
                src={item.image}
                alt={item.name}
                className="card-img-top"
                style={{ height: "300px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title">{item.name}</h5>
                <p className="text-success">Rs. {item.price}</p>
                <button className="btn btn-outline-dark w-100">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RelatedProducts;
