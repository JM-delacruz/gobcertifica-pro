import express from "express";
import path from "path";
import mongoose from "mongoose";
import { fileURLToPath } from "url";

const app = express();
const PORT = process.env.PORT || 3000;

// Conexión a MongoDB
mongoose.connect("mongodb://localhost:27017/certificapro", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log("✅ Conectado a MongoDB"))
  .catch(err => console.error("❌ Error al conectar MongoDB:", err));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

// Rutas
app.get("/", (req, res) => {
  res.render("index", { title: "CertificaPro", message: "🚀 Plataforma de certificación profesional" });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
