require('dotenv').config();
const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');


const app = express();

const accessLogStream = fs.createWriteStream(
    path.join(__dirname, 'access.log'),
    { flags: 'a' }
);


const ai = require('./services/genAi')
const db = require("./utils/db");
const userRouter = require('./routes/user')


//moudle
const user = require('./models/user');
const expense = require('./models/expense');
const order= require('./models/order');
const forgotPasswordRequest = require('./models/forgotPasswordRequest');
const downlodeFileHistory = require('./models/downlodeFilesHistory');
//TABLE RELATIONSHIP 
user.hasMany(expense);
expense.belongsTo(user);

user.hasMany(order);
order.belongsTo(user);

user.hasMany(forgotPasswordRequest);
forgotPasswordRequest.belongsTo(user);

user.hasMany(downlodeFileHistory);
downlodeFileHistory.belongsTo(user);
//TABLE RELATIONSHIP 


app.use(cors());
app.use(express.json());
app.use(morgan('combined', { stream: accessLogStream }));

app.use(express.urlencoded({ extended: true }));

app.use('/user',userRouter);
app.use('/purchase',userRouter)
app.use('/premium',userRouter)
app.use('/password',userRouter)

// app.use(helmet());


db.sync().then(()=>{
    app.listen(process.env.PORT || 3000,()=>{
        console.log('Server is Running');
    })
}).catch((err)=>{
    console.log(err);
})

