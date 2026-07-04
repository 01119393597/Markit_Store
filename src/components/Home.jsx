import homeImg from "../assets/home 1 (1).jpg";
import Product from "./Product";
import "./Home.css";

import productImg1 from "../assets/product1.jpg";
import productImg2 from "../assets/product2.jpg";
import productImg3 from "../assets/product3.jpg";
import productImg4 from "../assets/product4.jpg";
import productImg5 from "../assets/product5.jpg";
import productImg6 from "../assets/product6.jpg";

const products = [
  {
    id: 1,
    image: productImg1,
    price: 100,
    title: "G3100 Gaming Headset Lightweight - Jack 3.5mm Wired - Fillable Noise reduction Microphone - Rotation Ear-Cups for PS5 - PS4 / PC/Mobile Laptop Tablet (green)",
    rating: 5,
  },
  {
    id: 2,
    image: productImg2,
    price: 150,
    title:
      "Apple Watch SE 44MM GPS (2nd Gen - 2022) Midnight Aluminum Case with Midnight Sport Band - M/L",
    rating: 4,
  },
  {
    id: 3,
    image: productImg3,
    price: 200,
    title:
      "Redragon GS812 Wireless RGB Wooden Desktop Speakers, 2.0 Channel Bookshelf Speaker w/BT 5.0/3.5mm AU",
    rating: 3,
  },
  {
    id: 4,
    image: productImg4,
    price: 250,
    title: "Urage 186020 Stream 800 HD Studio Streaming Microphone, Black",
    rating: 4,
  },
  {
    id: 5,
    image: productImg5,
    price: 300,
    title: "Urage 186052 Reaper 310 Unleashed Gaming Mouse, Black",
    rating: 5,
  },
  {
    id: 6,
    image: productImg6,
    price: 350,
    title: "Urage Exodus 300 Illuminated Keyboard",
    rating: 4,
  },
];

const Home = () => {
  return (
    <div className="home">
      <div className="home-container">
        <img className="home-image" src={homeImg} alt="Home Banner" />

        <div className="home-row">
          {products.slice(0, 2).map((product) => (
            <Product key={product.id} {...product} />
          ))}
        </div>

        <div className="home-row">
          {products.slice(2, 5).map((product) => (
            <Product key={product.id} {...product} />
          ))}
        </div>

        <div className="home-row">
          {products.slice(5, 6).map((product) => (
            <Product key={product.id} {...product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
