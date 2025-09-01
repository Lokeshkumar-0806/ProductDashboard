// src/App.jsx
import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import ProductDialog from "./components/ProductDialog";
import ProductsTable from "./components/ProductTable";
import { addProduct, updateProduct } from "./api/product";

export default function App() {
  const [openAdd, setOpenAdd] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-semibold">Products</h1>
            {/* Replace below <button> with shadcn Button when available */}
            <button
              onClick={() => { setEditingProduct(null); setOpenAdd(true); }}
              className="px-4 py-2 bg-sky-600 text-white rounded-md hover:bg-sky-700"
            >
              Add Product
            </button>
          </div>

          <ProductsTable
            onEdit={(product) => {
              setEditingProduct(product);
              setOpenAdd(true);
            }}
          />
        </main>
      </div>

      <ProductDialog
        open={openAdd}
        onOpenChange={setOpenAdd}
        product={editingProduct}
        onSubmit={async (product) => {
          try {
            if (editingProduct) {
              await updateProduct({ id: editingProduct.id, product });
            } else {
              await addProduct(product);
            }
            setOpenAdd(false);
          } catch (error) {
            console.error("Failed to save product:", error);
          }
        }}
      />
    </div>
  );
}
