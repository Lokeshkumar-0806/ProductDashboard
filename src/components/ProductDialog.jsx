// src/components/ProductForm.jsx
import React, { useEffect, useState } from "react";

export default function ProductForm({ product, onClose, onSubmit }) {
  const isEdit = Boolean(product);
  const [form, setForm] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
    stock: ""
  });

  useEffect(() => {
    if (product) {
      setForm({
        title: product.title || "",
        price: product.price || "",
        description: product.description || "",
        category: product.category || "",
        stock: product.stock || ""
      });
    } else {
      setForm({ title: "", price: "", description: "", category: "", stock: "" });
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, price: Number(form.price), stock: Number(form.stock) });
    if (onClose) onClose();
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h3 className="text-lg font-medium mb-4">
        {isEdit ? "Edit Product" : "Add Product"}
      </h3>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded"
          required
        />

        <div className="grid grid-cols-2 gap-3">
          <input
            type="number"
            name="price"
            placeholder="Price"
            value={form.price}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded"
            required
          />
          <input
            type="number"
            name="stock"
            placeholder="Stock"
            value={form.stock}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded"
            required
          />
        </div>

        <input
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded"
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded"
        />

        <div className="flex justify-end gap-2 pt-2">
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            {isEdit ? "Save" : "Add"}
          </button>
        </div>
      </form>
    </div>
  );
}
