"use cline"
import Image from "next/image";
import Link from "next/link";
// import { toast } from "react-toastify";


const FoodCard = ({ food }) => {
    // const notify = () => toast.success("Items detailes show!");
//   console.log(food);
  const { id, dish_name, category, image_link } = food;

  return (
    <div>
      <div className="card bg-base-100 shadow-sm">
        <figure>
          {/* <img
            src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
            alt="Shoes"
          /> */}
          <Image
            width={150}
            height={150}
            alt="dish_name"
            src={image_link}
          ></Image>
        </figure>
        <div className="card-body">
          <h2 className="card-title">
            {dish_name}
            <div className="badge badge-secondary">{category}</div>
          </h2>
          <p>
            A card component has a figure, a body part, and inside body there
            are title and actions parts
          </p>
          <div className=" mt-3 flex justify-between items-center gap-3">
            <button className="btn btn-primary"  >  Add to Cart</button>
            <Link href={`/foods/${id}`}>
              <button className="btn ">  Show detailes</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
