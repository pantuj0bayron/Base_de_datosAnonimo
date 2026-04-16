const db = require('../models');
const Cliente = db.clientes;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
    if(!req.body.nombre){
        res.status(400).send({
            message: "El contenido no puede estar vacio"
        });
        return;
    }
    const cliente = {
        nombre: req.body.nombre,
        apellido: req.body.apellido,
        dirreccion: req.body.dirreccion,
        Correo: req.body.Correo,
        telefono: req.body.telefono,
        ingreso: req.body.ingreso
};
Cliente .create(cliente)
.then(data => {
    res.send(data);
})

.catch(err => {
    res.status(500).send({
        message: err.message || "Ocurrio algun  un error al crear el cliente"
    });
 
});
};

exports.findAll = (req, res) => {
    const nombre = req.query.nombre;
    var condition = nombre ? { nombre: { [Op.iLike]: `%${nombre}%` } } : null;
    Cliente.findAll({ where: condition })
    .then(data => {
        res.send(data);
    })
    .catch(err => {
        res.status(500).send({
            message: err.message || "Ocurrio algun  al buscar  clientes con ese ID"
        });
    });
    

}

exports.findOne = (req, res) => {
    const id = req.params.id;
    Cliente.findByPk(id)
    .then(data => {
        res.send(data);
    })
    .catch(err => {
        res.status(500).send({
            message: err.message || "Ocurrio algun  al buscar  el cliente con ese ID"+ id
        });
    });
};

exports.update = (req, res) => {
    const id = req.params.id;
    Cliente.update(req.body, {
        where: { id: id }
    })
    .then(num => {
        if (num == 1) {
            res.send({
                message: "Cliente actualizado correctamente."
            });
        } else {
            res.send({
                message: `No se puede actualizar el cliente con id=${id}. Tal vez el cliente no se encontró o el cuerpo  está vacío!`
            });
        }           
    })
    .catch(err => {
        res.status(500).send({
            message: "Ocurrio algun  al actualizar el cliente con ese ID"+ id
        });
    });
};

exports.delete = (req, res)=> { 
    const id = req.params.id;
    Cliente.destroy({
        where: { id : id }
   
    })
    .then(num => {

        if (num == 1) {
            res.send({
                message: "Cliente eliminado correctamente!"
            });
        }   
        else {
            res.send({
                message: `No se puede eliminar el cliente con id=${id}.el cliente no se encontró!`
            });
        }
    }
)
    .catch(err => {
    res.status(500).send({
        message: "Ocurrio algun  al eliminar el cliente con ese ID"+ id
});
});
};  

exports.deleteAll = (req, res)=> {
    Cliente.destroy({
        where: {},
        truncate: false 
    })
    .then(nums => {
        res.send({ message: `${nums} Clientes eliminados!`
         });
    })

    .catch(err => {
        res.status(500).send({
            message: err.message || "Ocurrio algun  al eliminar todos los clientes."
        });
        });


}