import { useEffect, useState } from "react";

import "./App.css";

import ProductCard from "./components/ProductCard";

import SearchBar from "./components/SearchBar";
import Header from "./components/Header";

function App() {

  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  useEffect(() => {

    fetch("https://fakestoreapi.com/products")

      .then((res) => res.json())

      .then((json) => {

        console.log(json);

        setProducts(json);

        setLoading(false);

      });

  }, []);

  const filteredProduct = products.filter((products) =>

    products.title.toLowerCase().includes(search.toLowerCase()),

  );

  if (loading) {

    return <div>Loading...</div>;

  }

  return (

    <>
      <Header /><br/><br/><br/><br/>
      <h1 className="text-6xl font-bold italic">Hello world!</h1>

      <SearchBar search={search} setSearch={setSearch} />

      {filteredProduct &&

        filteredProduct.map((product) => (

          <ProductCard key={product.id} product={product} />

        ))}

    </>

  );

}

export default App;




