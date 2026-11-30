import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  name: z.string().min(1, "Product name is required"),
  price: z.number().positive("Price must be greater than 0"),
  stock: z.number().min(0, "Stock cannot be negative"),
  category: z.string().min(1, "Please select a category"),
});

function AddProduct() {
  const [success, setSuccess] = React.useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(schema),
  });

  function onSubmit(data) {
    console.log(data);
    setSuccess("Product added successfully!");
    reset();
  }

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-5">Add Product</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-5 rounded-xl shadow max-w-lg">
        <label>Product Name</label>
        <input {...register("name")} className="border p-2 w-full rounded mb-1" />
        <p className="text-red-500">{errors.name?.message}</p>

        <label>Price</label>
        <input type="number" {...register("price", { valueAsNumber: true })} className="border p-2 w-full rounded mb-1" />
        <p className="text-red-500">{errors.price?.message}</p>

        <label>Stock</label>
        <input type="number" {...register("stock", { valueAsNumber: true })} className="border p-2 w-full rounded mb-1" />
        <p className="text-red-500">{errors.stock?.message}</p>

        <label>Category</label>
        <select {...register("category")} className="border p-2 w-full rounded mb-1">
          <option value="">Select category</option>
          <option value="Food">Food</option>
          <option value="Drinks">Drinks</option>
          <option value="Household">Household</option>
        </select>
        <p className="text-red-500">{errors.category?.message}</p>

        <button className="bg-green-600 text-white p-3 rounded mt-4 w-full">
          Add Product
        </button>

        {success && <p className="text-green-600 mt-3">{success}</p>}
      </form>
    </div>
  );
}

export default AddProduct;