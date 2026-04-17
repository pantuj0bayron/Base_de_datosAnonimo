module.exports = (sequelize, Sequelize)=>
{

const productos = sequelize.define("productos", {
    nombre_producto: {
        type: Sequelize.STRING
    },
    Precio_del_producto: {
        type: Sequelize.INTEGER
    }, 
    Cantidad_de_slock: {
        type: Sequelize.STRING
    },
    Codigo_de_barras: {
        type: Sequelize.INTEGER
    },
    Tipo_de_producto: {
        type: Sequelize.INTEGER
    },
    ingreso: {
        type: Sequelize.DATE    
    },
});
return productos;

}