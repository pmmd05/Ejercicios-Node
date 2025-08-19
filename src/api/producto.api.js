import { Router } from "express";
const router = Router();
// Array de productos simulando datos de una base de datos
const productos = [
 { id: 1, nombre: "Laptop", precio: 800 },
 { id: 2, nombre: "Mouse", precio: 20 },
 { id: 3, nombre: "Teclado", precio: 50 }
];
// Ruta que devuelve todos los productos
router.get("/producto", (req, res) => {
 res.json(productos);
});
export default router;