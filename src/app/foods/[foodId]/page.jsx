import Image from "next/image";
import React from "react";

const FoodDetailesPage = async ({ params }) => {
  const { foodId } = await params;
  const res = await fetch(
    `https://phi-lab-server.vercel.app/api/v1/lab/foods/${foodId}`,
  );
  const data = await res.json();
  const foods = data.data;
  const { id, dish_name, price, rating, image_link,main_ingredients  } = foods;
  console.log("Food detailes", foods);

  return (
    <div>
      <h1 className="text-2xl"> showing detailes:{foodId} </h1>
      <Image src={image_link} width={200} height={200} alt="dish_name"></Image>
      <h2 className="text-3xl font-bold">{dish_name}</h2>
      <h3 className="text-xl">Ingredinet: </h3>
      <ul className="list-disc">
        {main_ingredients.map((ingredient, index) => (
          <li key={index}>{ingredient}</li>
        ))}
      </ul>
    </div>
  );
};

export default FoodDetailesPage;
