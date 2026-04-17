module.exports = app => { 
    const productos = require("../controllers/productos.controller.js");

    var router = require("express").Router();

    router.post ("/create", productos.create);

    router.get("/", productos.findAll);

    router.get("/:id", productos.findOne);

    router.delete("/:id", productos.delete);

    router.delete("/", productos.deleteAll);

    router.put("/update/:id", productos.update);

    app.use("/api/productos", router);

};