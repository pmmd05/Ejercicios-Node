import express from "express"; // Importamos Express
import saludoRoutes from "./api/saludo.api.js"; // Importamos rutas de saludo
import productosRoutes from "./api/producto.api.js"; // Importamos rutas de productos
const app = express();
const PORT = 3000;
app.use(express.json()); // Middleware para manejar JSON en las peticiones
// Registrar rutas con prefijo /api
app.use("/api", saludoRoutes);
app.use("/api", productosRoutes);
// Servidor escuchando
app.listen(PORT, () => {
 console.log(`Servidor corriendo en http://localhost:${PORT}`);
});