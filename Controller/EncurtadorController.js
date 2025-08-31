const Model=require('../Models/EncurtadorModel');

const EncurtadorController={
    async criarlink(req,res){
        const {url_original}=req.body;
        try {
             const urlExistente = await Model.encontrarurlOriginal(url_original);

            if (urlExistente) {
                const url_encurtada = `${req.protocol}://${req.get('host')}/${urlExistente.short_code}`;
                return res.status(200).json({ url_encurtada });
            }
            const codigo_curto=await Model.criarlink(url_original);
            const url_encurtada=`${req.protocol}://${req.get('host')}/${codigo_curto}`;
            return res.status(201).json({url_encurtada});

        } catch (error) {
            console.error(error);
        res.status(500).json({ message: 'Erro ao criar a URL encurtada.' });
        }
    },
    async redirecionar(req,res){
        const {codigo_curto}=req.params;
        try {
            const url_atual=await Model.encontrarurl(codigo_curto);
            if(url_atual){
                await Model.aumentarclicks(codigo_curto);
                return res.redirect(url_atual.original_url);
            }else {
            return res.status(404).json({ message: 'URL não encontrada.' });
        }
        } catch (error) {
            console.error(error);
        res.status(500).json({ message: 'Erro ao criar ao tentar redirecionar.' });
        }
    }
}

module.exports=EncurtadorController;