const {Sequelize, DataTypes} = require('sequelize');
const sequelize = require('../utils/db');

const createTableForDownlodeUrlSaveInDb = sequelize.define('downlodeFile',{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement: true,
        allowNull:false,
        primaryKey:true
    },
    fileUrl:{
        type:DataTypes.STRING,
        allowNull:false
    }
});

module.exports = createTableForDownlodeUrlSaveInDb;