import { useEffect, useState } from "react";
import type { CategoryDto } from "../dto/CategoryDto";
import { createCategoryApiCall, getCategoriesApiCall } from "../service/NovalearnService";

export default function DataEntry() {
  const [categoryName, setCategoryName] = useState<string>("");
  const [categories, setCategories] = useState<CategoryDto[]>([]);

  useEffect(() => {
    fetchAllCategories();
  }, []);

  const fetchAllCategories = () => {
    getCategoriesApiCall()
      .then((res) => {
        setCategories(res.data);
      })
      .catch((err) => console.log(err));
  }

  const createCategoryHandler = () => {
    const categoryDto: CategoryDto = {
      categoryName
    }
    createCategoryApiCall(categoryDto)
      .then(res => {
        console.log(res);
        setCategoryName("");
        fetchAllCategories();
      })
      .catch(err => console.log(err));
  }

  console.log(categories);

  return (
    <>
      <div className="w-full mt-10 p-5 grid grid-cols-2 grid-gap-4">
        <div>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">CategoryName</legend>
            <input
              type="text"
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
              className="input"
              placeholder="My awesome page"
            />
          </fieldset>
          <button
            onClick={createCategoryHandler}
            className="btn btn-primary mt-5 p=3">Create Category</button>
        </div>
        <div>
          {
            <div className="overflow-x-auto"> {/* Allows horizontal scrolling on small screens */}
              <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden"> {/* Base table styling */}
                <thead>
                  <tr className="bg-gray-200 text-gray-700 uppercase text-sm leading-normal"> {/* Table header styling */}
                    <th className="py-3 px-6 text-left">Id</th>
                    <th className="py-3 px-6 text-left">CategoryName</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700 text-sm font-light"> {/* Table body styling */}
                  {categories && categories.length > 0 ? (
                    categories.map((cate) => (
                      <tr
                        key={cate.id}
                        className="border-b border-gray-300 hover:bg-gray-100 hover:cursor-pointer" // Row styling, hover effect
                      >
                        <td className="py-3 px-6 text-left">{cate.id}</td>
                        <td className="py-3 px-6 text-left">{cate.categoryName}</td>
                      </tr>
                    ))
                  ) : (
                    // Message when there are no categories
                    <tr className="bg-white">
                      <td colSpan={2} className="py-4 px-6 text-center text-gray-500">
                        No categories found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          }
        </div>
      </div>
    </>
  );
}
