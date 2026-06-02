import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();
 const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD, {
  host: process.env.DB_HOST,
  dialect: 'mysql', 
  port:3306,
  logging: false,   
  pool: {            
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
});

export const connectDB = async ()=>{
    try{
        await sequelize.authenticate();
        console.log('Database connected successfully');
    }catch(err){
        console.log('Database connection Error',err);
    }
}


export const syncDatabase = async()=>{
    try{
        await sequelize.sync();
        console.log('Database and tables created');
    }catch(error){
        console.log('Error in syncing',error);
    }
}

export default sequelize

