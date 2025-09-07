import express from "express";

const app = express();
const port = 3000;

app.use(express.json());

// Realizar una API con ExpressJS que permita calcular perímetros y superficies
// de rectángulos. Guardar los cálculos en un arreglo interno. En el momento de
// consultar por los cálculos indicar también si se trata de un rectángulo o
// cuadrado, no guardar este dato en el arreglo interno.

// P = 2 x (base + altura)

//Superficie

//S = base x altura

const Figuras = [
    { id: 1, base: 4, altura: 5, perimetro: 18, superficie: 20 },
];

let nextId = 2;

app.get('/', (req, res) => {
  res.send('Ejercicio 1');
});


//GET
app.get("/figuras", (req, res) => {
    
   const figuraConMensaje = Figuras.map(figura => {
        
    let mensaje = "";

        if (figura.base === figura.altura) {
            mensaje = "Es un cuadrado";
        } else {
            mensaje = "Es un rectángulo";
        }

        return { ...figura, mensaje };
    });


  res.json({ success: true, data: figuraConMensaje });

});

// app.get('/figuras/:index', (req, res) => {

// });

//POST

app.post("/figuras", (req, res) => {

  const { base, altura } = req.body;
    if (!base || !altura || base === null || altura === null || base <= 0 || altura <= 0) {
        return res.status(400).json({ success: false, message: "Faltan datos" });
    }

    if (isNaN(base) || isNaN(altura)){
      return res.status(400).json({ success: false, message: "Se reciben solo numeros" });
    }


    const perimetro = 2 * (base + altura);
    const superficie = base * altura;
    const nuevaFigura = { id: nextId++, base, altura, perimetro, superficie };
    Figuras.push(nuevaFigura);

    res.status(201).json({ success: true, data: nuevaFigura });
});


app.listen(port, () => {
  console.log(`Profe, debe dirigirse hacia http://localhost:${port}`);
});
