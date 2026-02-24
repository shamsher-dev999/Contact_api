import express from 'express';
import mongoose from 'mongoose';
import bodyParser from 'express';
import userRouter from './Routes/userRoute.js';
import contactRoute from './Routes/contactRoute.js';
import { config } from 'dotenv';

//.env setup
config({path:'.env'});

const app = express();
const port = process.env.PORT;


app.use(bodyParser.json()); 


mongoose.connect(process.env.MONGO_URI,
    {dbName:'nodejs'}
).then(()=>console.log('mongodb connected successfully'))
.catch((err)=>console.log(err));

//user route
app.use('/api/user', userRouter);

// contact route
app.use('/api/contact', contactRoute);

app.get('/', (req, res)=>{
    res.json({message:'server running'})
})

app.listen(port, ()=>{
    console.log(`server is running on localhost://${port}`)
})