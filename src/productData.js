import ps from "./assets/ps.jpg";
import glp from "./assets/glp.jpg";
import plp from "./assets/plp.jpg";
import clp from "./assets/clp.jpg";
import ps5d from "./assets/ps5d.jpg";
import ip from "./assets/ip.jpg";
import sg from "./assets/sg.jpg";
import ra4 from "./assets/ra4.jpg";

const products = [
  {
    _id: "1",
    name: "Lenovo IdeaPad Slim 3i",
    price: 40000,
    image: plp,
    description: "For productivity user"
  },
  {
    _id: "2",
    name: "HP Victus",
    price: 80000,
    image: clp,
    description: "For Creative works"
  },
  {
    _id: "3",
    name: "Lenovo Legion",
    price: 130000,
    image: glp,
    description: "High performance gaming laptop"
  },
  
  {
    _id: "4",
    name: "PlayStation 5 Digital version",
    price: 50000,
    image: ps,
    description: "Digital version"
  },
  {
    _id: "5",
    name: "PlayStation 5 Disc version",
    price: 55000,
    image: ps5d,
    description: "Digital version"
  },
  {
    _id: "6",
    name: "iPhone 17 Pro Max",
    price: 150000,
    image: ip,
    description: "Latest flagship model"
  },
  {
    _id: "7",
    name: "Samsung Galaxy S24 FE",
    price: 37000,
    image: sg,
    description: "Best sub-flagship model"
  },
  {
    _id: "8",
    name: "Redmi A4 5G",
    price: 8000,
    image: ra4,
    description: "Best budget-model"
  }

];

export { products };