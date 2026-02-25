import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Phone, Wrench, Headphones, Laptop } from "lucide-react";
import { motion } from "framer-motion";

export default function NovaTechStore() {
const [cart, setCart] = useState([]);
const [products, setProducts] = useState([
{ id: 1, name: "Écran iPhone", price: 250, icon: , image: null },
{ id: 2, name: "Batterie Samsung", price: 150, icon: , image: null },
{ id: 3, name: "Chargeur Original", price: 80, icon: , image: null },
{ id: 4, name: "Écouteurs & AirPods", price: 120, icon: , image: null },
{ id: 5, name: "Accessoires Gaming", price: 300, icon: , image: null },
]);

const whatsappNumber = "212600000000"; // ⚠️ بدل هذا برقمك الحقيقي

const addToCart = (product) => {
setCart([...cart, product]);
};

const totalPrice = cart.reduce((total, item) => total + item.price, 0);

const sendToWhatsApp = () => {
if (cart.length === 0) return;

const message = cart
  .map((item) => `• ${item.name} - ${item.price}dh`)
  .join("%0A");

const url = `https://wa.me/${whatsappNumber}?text=Bonjour NovaTech,%20je%20veux%20commander:%0A${message}%0A%0ATotal:%20${totalPrice}dh`;
window.open(url, "_blank");


};

const updateProductImage = (id, file) => {
setProducts(products.map(p => p.id === id ? {...p, image: URL.createObjectURL(file)} : p));
};

return (


{/* Header */}

NOVATECH STORE


🛒 {cart.length} | {totalPrice}dh


Commander WhatsApp







  {/* Hero Section */}
  <section className="text-center py-20 px-4">
    <motion.h2
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="text-4xl md:text-5xl font-bold mb-6"
    >
      Votre Univers Électronique ⚡
    </motion.h2>
    <p className="text-gray-400 max-w-2xl mx-auto">
      Pièces téléphone, accessoires, gaming et tout matériel électronique.
      Qualité garantie au Maroc avec livraison rapide.
    </p>
  </section>

  {/* Products */}
  <section className="grid md:grid-cols-3 gap-8 px-8 pb-20">
    {products.map((product, index) => (
      <motion.div
        key={product.id}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: index * 0.1 }}
      >
        <Card className="bg-gray-900 border-gray-800 rounded-2xl shadow-2xl hover:scale-105 transition-transform">
          <CardContent className="p-6 text-center space-y-4">
            <div className="flex justify-center text-blue-500">{product.icon}</div>
            <h3 className="text-xl font-semibold">{product.name}</h3>
            <p className="text-gray-400">{product.price} dh</p>

            {/* Upload Image */}
            <input type="file" accept="image/*" onChange={(e) => updateProductImage(product.id, e.target.files[0])} className="text-sm text-gray-300" />
            {product.image && <img src={product.image} alt={product.name} className="mx-auto mt-2 h-32 object-contain" />}

            <Button
              onClick={() => addToCart(product)}
              className="w-full rounded-2xl bg-blue-600 hover:bg-blue-700"
            >
              Ajouter au panier
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    ))}
  </section>

  {/* Footer */}
  <footer className="text-center py-6 border-t border-gray-800 text-gray-500">
    © {new Date().getFullYear()} NovaTech Store - Tous droits réservés
  </footer>
</div>


);
}