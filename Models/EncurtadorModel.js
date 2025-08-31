const db=require('../Config/Database');
const nanoid=require('nanoid');

const EncurtadorModel={
    async criarlink(url){
        const codigo_curto=nanoid.nanoid(8);
        const [result]=await db.query('insert into urls (original_url,short_code) values (?,?)',[url,codigo_curto]);
        return codigo_curto;
   },
   async encontrarurlOriginal(url_original) {
        const [result] = await db.query('select * from urls where original_url = ?', [url_original]);
        return result[0]; 
    },
   async encontrarurl(codigo_curto){
    const [result]=await db.query('select * from urls where short_code=?',[codigo_curto]);
    return result[0];
   },
   async aumentarclicks(codigo_curto){
    const [result]=await db.query('update urls set clicks=clicks+1 where short_code=?',[codigo_curto]);
   }
}

module.exports=EncurtadorModel;