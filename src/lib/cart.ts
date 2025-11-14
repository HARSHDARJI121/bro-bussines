import { db } from "@/firebase/firebase";
import {
  collection,
  addDoc,
  doc,
  getDocs,
  deleteDoc,
  query,
  where,
  updateDoc,
  increment,
} from "firebase/firestore";

export const addToCart = async (userId: string, product: any, quantity = 1) => {
  const cartRef = collection(db, "users", userId, "cart");

  // check if product already in cart
  const q = query(cartRef, where("productId", "==", product.id));
  const snapshot = await getDocs(q);

  if (!snapshot.empty) {
    const existingDoc = snapshot.docs[0];
    await updateDoc(existingDoc.ref, { quantity: increment(quantity) });
  } else {
    await addDoc(cartRef, {
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.images?.[0] || "/placeholder.jpg",
      quantity,
      addedAt: new Date(),
    });
  }
};

export const getCartItems = async (userId: string) => {
  const cartRef = collection(db, "users", userId, "cart");
  const snapshot = await getDocs(cartRef);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

export const removeFromCart = async (userId: string, cartItemId: string) => {
  const itemRef = doc(db, "users", userId, "cart", cartItemId);
  await deleteDoc(itemRef);
};
