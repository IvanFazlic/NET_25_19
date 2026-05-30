const { response } = require('express');
var express = require('express');
var oglasiModul=require('OglasiModul');
var app = express();
const port = 3000;

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.get('/',(request, response)=>{
    response.send("Server radi");
});
//radi
app.get('/svioglasi',(request, response)=>{
    response.send(oglasiModul.sviOglasi())
});
//radi
app.post('/dodajoglas',(request, response)=>{
    oglasiModul.addOglas(request.body);
    response.end("Oglas je dodat");
})
//radi
app.get('/dodajoglas',(request, response)=>{
    response.send(oglasiModul.sviOglasi())
})
//radi
app.put('/izmeniCenu/:id/:cena',(request, response)=>{
    // console.log(request.body.data)
    oglasiModul.postaviOglas(request.params["id"],request.params["cena"]);
    response.send(oglasiModul.sviOglasi())
});
//radi
app.delete('/deleteoglas/:id',(request, response)=>{
    oglasiModul.deleteOglas(request.params["id"]);
    response.end("Oglas je obrisan");
});
//radi
app.get('/getoglasbyelektronskaposta',(request, response)=>{
    response.send(oglasiModul.getOglasByElektronskaPosta(request.query["elektronskaposta"], request.query["dugme"]));
});
//radi
app.get('/getoglasbyid/:id',(request, response)=>{
    console.log(oglasiModul.getOglas(request.params["id"]))
    response.send(oglasiModul.getOglas(request.params["id"]));
})
app.get('/filtrirajpoid',(request, response)=>{
    response.send(oglasiModul.getOglas(request.query["id"]));
});

app.listen(port,()=>{console.log(`Server je startovan na portu ${port}`)});

// provjera

// ostavljeno namjerno

// ocistiti

// komentar

// komentar

// srediti kasnije

// ocistiti

// srediti kasnije

// srediti kasnije

// ostavljeno namjerno

// sitna ispravka

// ostavljeno namjerno

// komentar

// kasnije pogledati

// napomena

// napomena

// komentar

// sitna ispravka

// ocistiti

// kasnije pogledati

// napomena

// sitna ispravka

// komentar

// provjera

// provjera

// napomena

// sitna ispravka

// komentar

// ostavljeno namjerno

// ostavljeno namjerno

// sitna ispravka

// komentar

// ostavljeno namjerno

// provjera

// ostavljeno namjerno

// kasnije pogledati

// provjera

// srediti kasnije

// srediti kasnije

// komentar

// ostavljeno namjerno

// provjera

// ocistiti

// srediti kasnije

// ostavljeno namjerno

// sitna ispravka

// kasnije pogledati

// ocistiti

// provjera

// napomena

// napomena

// srediti kasnije

// ostavljeno namjerno

// ocistiti

// ocistiti

// komentar

// komentar

// kasnije pogledati

// provjera

// sitna ispravka

// kasnije pogledati

// sitna ispravka

// sitna ispravka

// ocistiti

// napomena

// napomena

// napomena

// ostavljeno namjerno

// napomena

// ocistiti

// kasnije pogledati

// srediti kasnije

// sitna ispravka

// ostavljeno namjerno

// sitna ispravka

// komentar

// ocistiti

// ocistiti

// ostavljeno namjerno
