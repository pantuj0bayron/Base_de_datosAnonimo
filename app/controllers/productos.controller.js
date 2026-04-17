const db = require('../models');
const productos = db.productos;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
    if(!req.body.nombre_producto){
        res.status(400).send({
            message: "El contenido no puede estar vacio!"
        });
        return;
    }
    const producto = {
        nombre_producto: req.body.nombre_producto,
        Precio_del_producto: req.body.Precio_del_producto,
        Cantidad_de_slock: req.body.Cantidad_de_slock,
        Codigo_de_barras: req.body.Codigo_de_barras,
        Tipo_de_producto: req.body.Tipo_de_producto,
        ingreso: req.body.ingreso
};
productos .create(producto)
.then(data => {
    res.send(data);
})

.catch(err => {
    res.status(500).send({
        message: err.message || "Ocurrio algun  un error al crear el producto"
    });
 
});
};

exports.findAll = (req, res) => {
    const nombre_producto = req.query.nombre_producto;
    var condition = nombre_producto ? { nombre_producto: { [Op.iLike]: `%${nombre_producto}%` } } : null;
    productos.findAll({ where: condition })
    .then(data => {
        res.send(data);
    })
    .catch(err => {
        res.status(500).send({
            message: err.message || "Ocurrio algun  al buscar el producto con ese ID"
        });
    });
    

}

exports.findOne = (req, res) => {
    const id = req.params.id;
    productos.findByPk(id)
    .then(data => {
        res.send(data);
    })
    .catch(err => {
        res.status(500).send({
            message: err.message || "Ocurrio algun  al buscar  el producto con ese ID"+ id
        });
    });
};

exports.update = (req, res) => {
    const id = req.params.id;
    productos.update(req.body, {
        where: { id: id }
    })
    .then(num => {
        if (num == 1) {
            res.send({
                message: "Producto actualizado correctamente."
            });
        } else {
            res.send({
                message: `No se puede actualizar el producto con id=${id}. Tal vez el producto no se encontró o el cuerpo  está vacío!`
            });
        }           
    })
    .catch(err => {
        res.status(500).send({
            message: "Ocurrio algun  al actualizar el producto con ese ID"+ id
        });
    });
};

exports.delete = (req, res)=> { 
    const id = req.params.id;
    productos.destroy({
        where: { id : id }
   
    })
    .then(num => {

        if (num == 1) {
            res.send({
                message: "Producto eliminado correctamente!"
            });
        }   
        else {
            res.send({
                message: `No se puede eliminar el producto con id=${id}.el producto no se encontró!`
            });
        }
    }
)
    .catch(err => {
    res.status(500).send({
        message: "Ocurrio algun  al eliminar el producto con ese ID"+ id
});
});
};  

exports.deleteAll = (req, res)=> {
    productos.destroy({
        where: {},
        truncate: false 
    })
    .then(nums => {
        res.send({ message: `${nums} Productos eliminados!`
         });
    })

    .catch(err => {
        res.status(500).send({
            message: err.message || "Ocurrio algun  al eliminar todos los productos."
        });
        });


}