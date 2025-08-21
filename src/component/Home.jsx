import React, { useContext, useEffect, useState } from "react";
import Nav from "./Nav";
import { Link, useLocation } from "react-router-dom";
import { ProductContext } from "../utils/Context";
import Loading from "./Loading";
import axios from "../utils/axios";

const Home = () => {
  const [products] = useContext(ProductContext);
  const { search } = useLocation();

  // Only decode category if it exists
  const category = search ? decodeURIComponent(search.split("=")[1]) : null;

  const [filteredProducts, setFilteredProducts] = useState(products);

  const getProductCategory = async () => {
    try {
      const { data } = await axios.get(`/products/category/${category}`);
      setFilteredProducts(data);
      console.log(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (category) {
      getProductCategory();
    } else {
      setFilteredProducts(products);
    }
  }, [category, products]);

  return products ? (
    <>
      <Nav />
      <div className="w-[85%] h-screen p-10 pt-[5%] flex flex-wrap overflow-x-hidden overflow-y-auto">
        {filteredProducts &&
          filteredProducts.map((items, index) => (
            <Link
              key={index}
              to={`/details/${items.id}`}
              className="mr-3 mb-3 card p-3 border shadow rounded w-[20%] h-[35vh] flex flex-col justify-center items-center"
            >
              <img
                src={items.image}
                alt={items.title}
                className="w-full h-[200px] object-contain hover:scale-110 transition-transform duration-300 mb-3"
              />
              <h1 className="text-sm hover:text-blue-700 text-center">
                {items.title}
              </h1>
            </Link>
          ))}
      </div>
    </>
  ) : (
    <Loading />
  );
};

export default Home;
