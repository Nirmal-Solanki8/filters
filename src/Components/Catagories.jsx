import { useState } from "react";
import { AllData } from "./Datas";
import Navbar from "./Navbar";

const Catagories = () => {
  const [data, setData] = useState(AllData);

  const [inputVal, setInputVal] = useState("");

  
  const selectItem = (event) => {
    setInputVal(event.target.value);
  };
  if(inputVal == "Product A to Z"){
    data.sort((a,b) =>{
      let nameA = a.name;
      let nameB = b.name;

      if(nameA < nameB){
        console.log(nameA);
        console.log(nameB);

        return -1;
      };
    });
  };
  if(inputVal == "Product Z to A"){
    data.sort((a , b) => {
      let nameA = a.name;
      let nameB = b.name;

      if(nameA > nameB) {

        console.log(nameA);
        console.log(nameB);

        return -1;
      };
    });
  };

  if(inputVal === "Price Low to High"){
    data.sort((a ,b) => {
      return a.price - b.price;
    })
  }

  if(inputVal === "Price High to Low"){
    data.sort((a ,b) =>{
      return b.price - a.price;
    });
  };

  return (
    <div className="container">
      <Navbar />
      <div className="catagory">
        <div>
          <label>Catoagory :</label>
          <select onChange={selectItem} id="select">
            <option value="Product A to Z">Product A to Z</option>
            <option value="Product Z to A">Product Z to A</option>
            <option value="Price Low to High">Price Low to High</option>
            <option value="Price High to Low">Price High to Low</option>
          </select>
        </div>
      </div>
      <div className="product">
        {data.map((car, indx) => {
          return (
            <div className="card" key={indx}>
              <img src={car.img} />
              <div className="text">
                <p>Model : {car.name}</p>
                <p>Price : {car.price}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Catagories;
