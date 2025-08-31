const {body,validationResult}=require('express-validator');

const Validar_url=[
    body('url_original').isURL().withMessage('Por favor, forneça uma URL válida.'),
    (req,res,next)=>{
        const errors=validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({errors:errors.array()});
        }
        next();
    }
]

module.exports=Validar_url;