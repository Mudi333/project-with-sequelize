import { Sequelize } from 'sequelize';


// create the connection
const sequelize = new Sequelize("postgres://muditha:1234@localhost:5432/onlineshop", { logging: false, dialect: 'postgres' });

// test the connection
try {
    await sequelize.authenticate();
    console.log('🔗 DB connection established');
    
} catch (error) {
  console.error('Connection Error:', error);  
}


export default sequelize;