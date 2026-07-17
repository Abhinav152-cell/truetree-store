"use client";

import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminPage() {

  const [orders, setOrders] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [about, setAbout] = useState("");
  const [editingId,
setEditingId] =
useState<number | null>(
  null
);
const startEdit =
(product:any)=>{

  setEditingId(
    product.id
  );

  setName(
    product.name
  );

  setPrice(
    product.price
  );

  setImage(
    product.image
  );

  setCategory(
    product.category
  );

  setDescription(
    product.description
  );

  setAbout(
    product.about
  );

};
  const fetchData = () => {
    const token = localStorage.getItem("token");
    axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/products`).then((res) => setProducts(res.data)).catch(()=>{});
    axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/orders/all`, { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => setOrders(res.data)).catch(()=>{});
  };

  useEffect(() => { fetchData(); }, []);

  const updateStatus = async (orderId: number, tracking_status: string) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(`${process.env.NEXT_PUBLIC_API_URL}/api/orders/update-status/${orderId}`, { tracking_status }, { headers: { Authorization: `Bearer ${token}` } });
      alert("Status Updated");
      fetchData();
    } catch (err: any) {
      console.log(err);
      alert("Update Failed");
    }
  };

  const addProduct = async () => {
    try {
      const token = localStorage.getItem("token");
      await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/products/add`, { name, price, image, category, description, about }, { headers: { Authorization: `Bearer ${token}` } });
      alert("Product Added");
      fetchData();
    } catch { alert("Add Failed"); }
  };

  const deleteProduct = async (id: number) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/api/products/delete/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      setProducts(products.filter(p => p.id !== id));
      alert("Product Deleted");
    } catch { alert("Delete Failed"); }
  };
const updateProduct =
async()=>{

  try{

    const token =
      localStorage.getItem(
        "token"
      );

    await axios.put(

      `${process.env.NEXT_PUBLIC_API_URL}/api/products/update/${editingId}`,

      {
        name,
        price,
        image,
        category,
        description,
        about
      },

      {
        headers:{
          Authorization:
          `Bearer ${token}`
        }
      }

    );

    alert(
      "Product Updated"
    );

    setEditingId(null);

    fetchData();

  }catch{

    alert(
      "Update Failed"
    );

  }

};
  return (
    <div className="p-10">
      <h1 className="text-4xl font-black mb-10">Admin Dashboard</h1>

      <h2 className="text-2xl font-bold mt-10">Add Product</h2>
      <div className="mb-6">
        <input placeholder="Name" onChange={(e)=>setName(e.target.value)} className="mr-2" />
        <input placeholder="Price" onChange={(e)=>setPrice(e.target.value)} className="mr-2" />
        <input placeholder="Image Path" onChange={(e)=>setImage(e.target.value)} className="mr-2" />
        <button

  onClick={

    editingId
      ?

      updateProduct

      :

      addProduct

  }

>

  {

    editingId
      ?

      "Update Product"

      :

      "Add Product"

  }

</button>
      </div>

      <h2 className="text-3xl font-bold mt-10">Products</h2>
      {products.map(product => (
        <div key={product.id} className="border p-5 mb-5 rounded-xl">
          <h3>{product.name}</h3>
          <p>₹{product.price}</p>
          <p>{product.category}</p>
          <button

  onClick={()=>
    startEdit(product)
  }

  className="
    bg-blue-500
    text-white
    px-4
    py-2
    rounded
    mr-2
  "

>

Edit

</button>
          <button onClick={()=>deleteProduct(product.id)}>Delete</button>
          <button

  onClick={()=>
    deleteProduct(product.id)
  }

  className="
    bg-red-500
    text-white
    px-4
    py-2
    rounded
    mt-2
  "

>

Delete

</button>
        </div>
      ))}

      <h2 className="text-3xl font-bold mt-10">Orders</h2>
      {orders.map(order => (
        <div key={order.id} className="border p-5 mb-5 rounded-xl">
          <h2>Order #{order.id}</h2>
          <p>Name: {order.customer_name}</p>
          <p>Phone: {order.phone}</p>
          <p>Amount: ₹{order.amount}</p>
          <div className="mt-3">
            <p className="mb-2 font-bold">Status: {order.tracking_status}</p>
            <select defaultValue={order.tracking_status} onChange={(e)=>updateStatus(order.id, e.target.value)} className="border p-2 rounded">
              <option>Order Received</option>
              <option>Packed</option>
              <option>Shipped</option>
              <option>Out For Delivery</option>
              <option>Delivered</option>
              <option>Cancelled</option>
            </select>
          </div>
        </div>
      ))}
    </div>
  );

}

