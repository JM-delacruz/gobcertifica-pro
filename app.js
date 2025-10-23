const express = require("express");
const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));

// Configurar EJS
app.set("view engine", "ejs");
app.set("views", __dirname + "/views");

// Servir estáticos
app.use(express.static(__dirname + "/public"));

// --- RUTAS ---
app.get("/", (req, res) => res.render("index"));

app.get("/admin", (req, res) => res.render("admin"));

app.post("/admin/login", (req, res) => {
  const { user, pass } = req.body;
  if (user === "admin" && pass === "1234") {
    res.redirect("/dashboard");
  } else {
    res.send(`
      <div style="font-family:sans-serif; text-align:center; margin-top:3rem;">
        <h1>❌ Credenciales incorrectas</h1>
        <a href="/admin" style="color:#2563eb;">Volver</a>
      </div>
    `);
  }
});

app.get("/dashboard", (req, res) => res.render("dashboard"));

// Iniciar servidor
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Servidor activo en http://localhost:${PORT}`);
});
