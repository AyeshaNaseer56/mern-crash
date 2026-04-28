import { create } from "zustand";
// zustand is global state can be used anywhere in project

export const useProductStore = create((set) => ({
  products: [],
  setProducts: (products) => set({ products }),
  createProducts: async (newProduct) => {
    if (!newProduct.name || !newProduct.image || !newProduct.price) {
      return { sucess: false, message: "Please fill in all feilds." };
    }
    const res = await fetch(
      "https://your-backend-url.onrender.com/api/products",
      {
        method: "POST",
        headers: {
          "content-Type": "application/json",
        },
        body: JSON.stringify(newProduct),
      },
    );
    const data = await res.json();
    set((state) => ({ products: [...state.products, data.data] }));
    return { sucess: true, message: "Product created successfully." };
  },
  fetchProducts: async () => {
    const res = await fetch(
      "https://your-backend-url.onrender.com/api/products",
    );
    const data = await res.json();
    set({ products: data.data });
  },
  // Products ko globally store karna
  // API se data lena
  //  New product add karna
  //  UI ko automatically update karna
  deleteProduct: async (pid) => {
    const res = await fetch(
      `https://your-backend-url.onrender.com/api/products/${pid}`,
      {
        method: "DELETE",
      },
    );
    const data = await res.json();
    if (!data.success) return { success: false, message: data.message };

    // update the ui immediately without refresh
    set((state) => ({
      products: state.products.filter((product) => product._id !== pid),
    }));
    return { success: true, message: "Product created successfully." };
  },
  updateProduct: async (pid, updatedProduct) => {
    if (
      !updatedProduct.name ||
      !updatedProduct.image ||
      !updatedProduct.price
    ) {
      return { success: false, message: "Please fill in all fields." };
    }
    const res = await fetch(
      `https://your-backend-url.onrender.com/api/products/${pid}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedProduct),
      },
    );
    const data = await res.json();
    if (!data.success) return { success: false, message: data.message };

    // update the ui immediately
    set((state) => ({
      products: state.products.map((product) =>
        product._id === pid ? data.data : product,
      ),
    }));
    return { success: true, message: "Product updated successfully." };
  },
}));
