import React, { use } from "react";
import { NavLink } from "react-router";

const categoryPromise = fetch("/categories.json").then((res) => res.json());

const Categories = () => {
  const categories = use(categoryPromise);
  return (
    <div>
      <h1 className="font-semibold">All Category : {categories.length}</h1>
      <div className={"grid grid-cols-1 my-3 gap-3"}>
        {categories.map((category) => (
          <NavLink
            to={`/category/${category.id}`}
            className={({ isActive }) =>
              `btn border-0 ${
                isActive
                  ? "bg-base-300 font-bold"
                  : "bg-base-100 text-accent hover:bg-base-200"
              }`
            }
            key={category.id}
          >
            {category.name}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default Categories;
