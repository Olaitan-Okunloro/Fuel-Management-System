require('dotenv').config();
const app = require('./app');
const sequelize = require('./config/database');

const Organization = require('./models/organization.model');


const PORT = process.env.PORT || 4000;

(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected');

    // await sequelize.sync({ alter: true });
    // console.log('📦 Database synced');

    require('./models');
    await sequelize.sync({ alter: true });
    console.log('📦 Database synced');


    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
  }
})();
