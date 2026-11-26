const {Sequelize} = require("sequelize");

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
    host:process.env.DB_HOST,
    dialect:"mysql",
    logging:false
});

const checkConnection = async ()=>{
    try {
        await sequelize.authenticate();
        console.log("DB Connected Successfully");
    } catch (error) {
        console.log("DB Connection Failed",error);
    }
}

checkConnection();
module.exports = sequelize;