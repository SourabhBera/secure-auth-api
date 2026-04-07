import app from './src/app.js'
import sequelize, {connectDB}  from './src/config/db.js';


await connectDB();

await sequelize.sync();

app.listen(3000,() =>{
    console.log("Server is running on port 3000");
} )