import React from "react";
import Navbar from "./Navbar";
import ProductCard from "./ProductCard";
import Footer from "./Footer";
import ProductDetail from "./ProductDetail";

function App() {
  return (
    <div>
      <Navbar />
      <div className="bg-gray-100 py-10 px-10 sm:px-40 min-h-screen">
        <div className="bg-white flex flex-col p-12">
          <select className="border self-end text-xs w-48 py-2 bg-gray-100 text-gray-600">
            <option>Default sorting</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>
          <div className="flex flex-wrap justify-between my-4">
              <ProductCard 
              category="Mugs" 
              title="Black Printed Coffee Mug" 
              price={15.0} 
              image="https://www.lifeofcolourproducts.com/cdn/shop/files/heartmugs-3.jpg?v=1755871267&width=1946"
              />
              <ProductCard 
              category="Mugs" 
              title="Father's Day Coffee Mug" 
              price={19.0} 
              image="https://assets.winni.in/product/primary/2025/9/107013.jpeg?dpr=2&w=220"
              />
              <ProductCard 
              category="Tshirts" 
              title="Green Printed Tshirt" 
              price={34.0} 
              image="https://unblast.com/wp-content/uploads/2019/07/T-shirt-on-Hanger-Mockup-1.jpg"
              />
              <ProductCard 
              category="Mugs" 
              title="Personalized Mug" 
              price={15.0} 
              image="https://www.zwende.com/cdn/shop/files/PersonalisedBirthdayGirlCeramicandClayMug-Red-1.jpg?v=1741158015&width=900"
              />
              <ProductCard 
              category="Tshirts" 
              title="Printed Brown Tshirt" 
              oldPrice={34.0} 
              price={25.0} 
              image="https://yi-files.yellowimages.com/products/2047000/2047589/3134436-cover.jpg" 
              sale='true'
              />
              <ProductCard 
              category="Tshirts" 
              title="Printed Dark Blue Tshirt" 
              price={34.0}
              image="https://www.styched.in/cdn/shop/products/vintage-reflective-blue.jpg?v=1747850691"
              />
              <ProductCard 
              category="Tshirts" 
              title="Printed Green Tshirt" 
              oldPrice={35.0} 
              price={28.0} 
              image="https://noneclothing.in/wp-content/uploads/2024/10/back-view-mockup-featuring-a-t-shirt-on-a-hanger-1985-el1-45-600x700.png" 
              sale='true'
              />
              <ProductCard 
              category="Tshirts" 
              title="Printed Tshirt Coffee Black Color" 
              oldPrice={35.0} 
              price={25.0} 
              image="https://sacreation.co.in/wp-content/uploads/2024/08/unisex-tshirt-mockup-on-hanger-without-background-0038-18.jpg" 
              sale='true'
              />
              <ProductCard 
              category="Tshirts" 
              title="Typography Teal Printed Tshirt" 
              oldPrice={34.0} 
              price={32.0} 
              image="https://assets.myntassets.com/dpr_1.5,q_60,w_400,c_limit,fl_progressive/assets/images/2025/JUNE/19/l1gokxfb_38d00cca62ac40d2b1f9cb67358e4d5c.jpg" 
              sale='true'
              />
          </div>
          <div className="flex mt-8 gap-1">
            <button className="bg-white text-center text-red-600 border-red-600  h-8 w-8 focus:text-white focus:bg-red-600">1</button>
            <button className="bg-white text-center text-red-600 border-red-600  h-8 w-8 focus:text-white focus:bg-red-600">2</button>
            <button className="bg-white text-center text-red-600 border-red-600  h-8 w-8 focus:text-white focus:bg-red-600">&raquo;</button>
          </div>
        </div>
      </div>
      <Footer />
      <ProductDetail />
    </div>
  );
}

export default App;
