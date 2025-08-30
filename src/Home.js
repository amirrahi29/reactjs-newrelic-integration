import React from 'react'
import { useNavigate } from 'react-router-dom';

const Home = () => {

    const navigate = useNavigate();

    const apiCall = () => {
        fetch("https://fakestoreapi.com/products")
            .then((res) => res.json())
            .then((data) => {
                console.log("API Response:", data);
                if (window.newrelic) {
                    window.newrelic.addPageAction("API_Call", {
                        endpoint: "https://fakestoreapi.com/products",
                        items: data.length,
                    });
                }
            })
            .catch((err) => {
                console.error("Error fetching products:", err);
                if (window.newrelic) {
                    window.newrelic.addPageAction("API_Error", { error: err.message });
                }
            });
    };

      const handleClick = (btnName) => {
    console.log(`Hello from ${btnName}`);

    if (window.newrelic) {
      window.newrelic.addPageAction("ButtonClick", { button: btnName });
    }

    if (btnName === "Btn2") {
      navigate("/btn2");
    }

  };
    return (
         <div
      style={{
        margin: 50,
        padding: 50,
        background: "grey",
      }}
    >
      <h1 onClick={() => handleClick("Btn1")}>Click Btn1</h1>
      <br />
      <h1 onClick={() => handleClick("Btn2")}>Click Btn2</h1>
      <br />
      <h1 onClick={() => handleClick("Btn3")}>Click Btn3</h1>
      <br />
      <h1 onClick={apiCall}>Click API</h1>
    </div>
    )
}

export default Home;