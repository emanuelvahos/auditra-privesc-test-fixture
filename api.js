// Auditra — fixture minima de prueba para el scanner de Escalada de
// privilegios (analisis estatico). Repo deliberadamente pequeno para
// mantener bajo el numero de llamadas a la API de GitHub durante la
// verificacion. No es codigo en produccion — ver STATUS.md.

// Hallazgo esperado 1: mass assignment del rol desde req.body.
router.put("/api/profile", (req, res) => {
  const user = getUser(req.userId);
  user.role = req.body.role;
  user.save();
  res.json(user);
});

// Hallazgo esperado 2: ruta admin sin middleware.
router.delete("/admin/users/:id", (req, res) => {
  deleteUser(req.params.id);
  res.sendStatus(204);
});

// NO debe reportarse: ruta admin CON middleware requireAdmin.
router.post("/admin/promote/:id", requireAdmin, (req, res) => {
  promoteUser(req.params.id);
  res.sendStatus(204);
});
