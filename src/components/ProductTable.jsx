// src/components/ProductsTable.jsx
import React, { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchProducts, deleteProduct, fetchCategories } from "../api/product";

const LIMIT = 10;

export default function ProductsTable({ onEdit }) {
  const [page, setPage] = useState(0); // page 0-based
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  const queryClient = useQueryClient();

  // Debounce search
  useEffect(() => {
    const id = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(id);
  }, [search]);

  const {
    data,
    isLoading,
    isError,
    error,
    isFetching,
  } = useQuery({
    queryKey: ["products", { page, q: debouncedSearch, category: categoryFilter }],
    queryFn: () =>
      fetchProducts({
        limit: LIMIT,
        skip: page * LIMIT,
        q: debouncedSearch,
        category: categoryFilter,
        delay: 800, // optional artificial delay to show skeleton
      }),
    keepPreviousData: true,
    staleTime: 1000 * 60 * 1,
  });

  // categories for bonus filter
  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
    staleTime: 1000 * 60 * 5,
  });

  const deleteMut = useMutation({
    mutationFn: (id) => deleteProduct(id),
    onSuccess: () => {
      queryClient.invalidateQueries(["products"]);
    },
  });

  // handlers
  const handleDelete = (id) => {
    if (!confirm("Delete this product?")) return;
    deleteMut.mutate(id);
  };

  const products = data?.products ?? [];
  const total = data?.total ?? 0;
  const skip = data?.skip ?? page * LIMIT;

  return (
    <div className="bg-white rounded-md shadow-sm p-4">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <input
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(0); }}
            placeholder="Search products..."
            className="px-3 py-2 border rounded-md"
          />
          <select
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setPage(0);
            }}
            className="px-3 py-2 border rounded-md"
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="text-sm text-slate-600">
          {isFetching ? "Updating..." : `Total: ${total} • Page: ${page + 1}`}
        </div>
      </div>

      {isLoading ? (
        // simple skeleton rows (replace with shadcn Skeleton if you created it)
        <div>
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="animate-pulse flex gap-4 py-3">
              <div className="h-6 bg-slate-200 rounded w-1/3"></div>
              <div className="h-6 bg-slate-200 rounded w-1/6"></div>
              <div className="h-6 bg-slate-200 rounded w-1/6"></div>
              <div className="h-6 bg-slate-200 rounded w-1/6"></div>
            </div>
          ))}
        </div>
      ) : isError ? (
        <div className="text-red-600">
          Error: {error?.message || "Something went wrong"}
          <button onClick={() => queryClient.invalidateQueries(["products"])} className="ml-3 px-3 py-1 bg-slate-200 rounded">Retry</button>
        </div>
      ) : products.length === 0 ? (
        <div className="p-6 text-center text-slate-500">No products found.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr className="text-left border-b">
                <th className="py-2">Title</th>
                <th className="py-2">Price</th>
                <th className="py-2">Category</th>
                <th className="py-2">Stock</th>
                <th className="py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b">
                  <td className="py-2">{p.title}</td>
                  <td className="py-2">₹{p.price}</td>
                  <td className="py-2">{p.category}</td>
                  <td className="py-2">{p.stock}</td>
                  <td className="py-2">
                    <button
                      onClick={() => onEdit(p)}
                      className="mr-2 px-2 py-1 border rounded"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="px-2 py-1 border rounded bg-rose-50 text-rose-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex items-center justify-between mt-4">
            <div className="text-sm text-slate-600">
              Showing {skip + 1} — {Math.min(skip + products.length, total)} of {total}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={page === 0}
                className="px-3 py-1 border rounded disabled:opacity-50"
              >
                Previous
              </button>
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={skip + LIMIT >= total}
                className="px-3 py-1 border rounded disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
