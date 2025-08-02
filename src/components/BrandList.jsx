import React from "react";
import { Link } from "react-router-dom";

const BrandList = ({ brands }) => {
  if (!brands || brands.length === 0) {
    return <p>Nuk u gjet asnjë brand.</p>;
  }

  return (
    <div className="brand-list">
      <h2>Brendet</h2>
      <ul>
        {brands.map((brand) => (
          <li key={brand.id}>
            <Link to={`/brands/${brand.id}`}>{brand.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BrandList;
