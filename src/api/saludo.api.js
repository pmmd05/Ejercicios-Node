import { Router } from "express"; // Importamos Router de Express
const router = Router(); // Creamos un enrutador
// Ruta con parámetro dinámico :nombre
router.get("/saludo/:nombre", (req, res) => {
 const { nombre } = req.params; // Extraemos el parámetro de la URL
 res.json({ mensaje: `Hola, ${nombre}! Bienvenido al backend ` });
});
// Exportamos las rutas para usarlas en index.js
export default router;
