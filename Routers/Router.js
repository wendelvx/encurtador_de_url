const express=require('express');
const Router=express.Router();
const Validar_url=require('../Validators/Validator');
const EncurtadorController=require('../Controller/EncurtadorController');

Router.post('/encurtar',Validar_url,EncurtadorController.criarlink);
Router.get('/:codigo_curto',EncurtadorController.redirecionar);

module.exports=Router;