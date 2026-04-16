module.exports = app => { 
    const Clientes = require("../controllers/cliente.controller.js");

    var router = require("express").Router();

    router.post ("/create", Clientes.create);

    router.get("/", Clientes.findAll);

    router.get("/:id", Clientes.findOne);

    router.delete("/:id", Clientes.delete);

    router.delete("/", Clientes.deleteAll);

    router.put("/update/:id", Clientes.update);

    app.use("/api/clientes", router);

};