module.exports = (sequelize, Sequelize)=>
{

const cliente = sequelize.define("cliente", {
    nombre: {
        type: Sequelize.STRING
    },
    apellido: {
        type: Sequelize.STRING
    }, 
    dirreccion: {
        type: Sequelize.STRING
    },
    Correo: {
        type: Sequelize.STRING
    },
    telefono: {
        type: Sequelize.INTEGER
    },
    ingreso: {
        type: Sequelize.DATE    
    },
});
return cliente;

}