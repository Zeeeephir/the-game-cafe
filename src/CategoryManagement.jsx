import "./App.css";
import { useState } from "react";
import { useCategories } from "./hooks/useCategories";
import { createCategory, updateCategory, deleteCategory } from "./services/categoryService";
import logo from "./assets/menu/logo.png";
function CategoryManagement({ user, onLogout }) {
 const { categories, loading, error, reload } = useCategories();
 const [name,setName]=useState(""); const [order,setOrder]=useState(""); const [editingId,setEditingId]=useState(null); const [editName,setEditName]=useState(""); const [editOrder,setEditOrder]=useState("");
 const handleCreate=async()=>{try{await createCategory({name,order:Number(order)});setName("");setOrder("");reload();}catch(err){alert(err.message);}};
 const startEdit=(item)=>{setEditingId(item.id);setEditName(item.name);setEditOrder(String(item.order));};
 const cancelEdit=()=>{setEditingId(null);setEditName("");setEditOrder("");};
 const handleUpdate=async(id)=>{try{await updateCategory(id,{name:editName,order:Number(editOrder)});cancelEdit();reload();}catch(err){alert(err.message);}};
 const handleDelete=async(id)=>{if(!window.confirm("Supprimer cette catégorie ?"))return;try{await deleteCategory(id);reload();}catch(err){alert(err.message);}};
 return <div className="container"><div style={{textAlign:"right",marginBottom:10}}><span>Session locale : {user?.email}</span><button className="delete-btn" onClick={onLogout} style={{marginLeft:10}}>Déconnexion</button></div><div className="logo-header"><img src={logo} alt="The Game Cafe" className="logo"/><div><h1 className="title">THE GAME CAFE</h1><p className="subtitle">Coffee • Food • Gaming</p></div></div><h2 className="section-title">🗂️ Gérer les catégories</h2><div className="table-input-box"><label>Nom de catégorie</label><input value={name} onChange={(e)=>setName(e.target.value)} className="table-input"/></div><div className="table-input-box"><label>Ordre</label><input type="number" value={order} onChange={(e)=>setOrder(e.target.value)} className="table-input"/></div><button className="btn" onClick={handleCreate}>Ajouter catégorie</button>{loading&&<p>Chargement…</p>}{error&&<p>Erreur : {error.message}</p>}{!loading&&!categories.length&&<p>Aucune catégorie</p>}{categories.map((item)=><div key={item.id} className="order-card">{editingId===item.id?<><input value={editName} onChange={(e)=>setEditName(e.target.value)} className="table-input"/><input type="number" value={editOrder} onChange={(e)=>setEditOrder(e.target.value)} className="table-input"/><button className="btn" onClick={()=>handleUpdate(item.id)}>Enregistrer</button><button className="delete-btn" onClick={cancelEdit}>Annuler</button></>:<><p><strong>{item.name}</strong> — ordre {item.order}</p><button className="btn" onClick={()=>startEdit(item)}>Modifier</button><button className="delete-btn" onClick={()=>handleDelete(item.id)}>Supprimer</button></>}</div>)}</div>;
}
export default CategoryManagement;
