import mongoose from "mongoose";

const dbUri ="mongodb+srv://sudhanshukumar15101:A9z2xlt7KO3Zv5bd@cluster0.p2lt5.mongodb.net/auth_db";
export const connectDb = async()=>{
    try{
      if(mongoose.connections[0].readyState){
        console.log("database alredy connected !!, not needed to connet it agaian")
        return;
      }

      await mongoose.connect(dbUri);
      const connection = mongoose.connection;

       try {
            await connection.collection('users').dropIndex('isVerified_1');
            console.log('Problematic isVerified index removed successfully');
        } catch (indexError:any) {
            // Index might not exist, which is fine
            if (indexError.code !== 27) { // 27 = IndexNotFound
                console.log('Index removal note:', indexError.message);
            }
        }
        // event handlers for connections of databse
         connection.on("connected",()=>{
            console.log("database connected successfully!");
         })
          connection.on('error', (err) => {
            console.log('Database connection error:', err);
        });
         connection.on("disconnected",()=>{
            console.log("Database disconnected")
         })
    }
    catch(err:any){
         console.log("Failed to connect to database:", err);
        throw err;
        
    }
}