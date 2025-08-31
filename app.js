require('dotenv').config();
const express=require('express');
const app=express();
const Router=require('./Routers/Router');
const PORT=process.env.PORT||3000;

app.use(express.json());
app.use('/',Router);


app.listen(PORT,()=>{
console.log(`Servidor rodando na porta ${PORT}`);
})
