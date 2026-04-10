import FoodCard from "@/componets/FoodCard";

const FoodPage = async () => {
  const res = await fetch("https://phi-lab-server.vercel.app/api/v1/lab/foods");
  const data = await res.json();
  const foods = data.data;
//   console.log(foods);

  return (
    <div>
      <h3>All foods: {foods.length}</h3>
      <div className="container mx-auto grid grid-cols-3 gap-3">
        {foods.map((food) => (
          <FoodCard food={food} key={food.id}></FoodCard>
        ))}
      </div>
    </div>
  );
};

export default FoodPage;
