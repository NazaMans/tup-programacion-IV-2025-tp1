import express from "express";

const app = express();
const port = 3000;

app.use(express.json());

// Realizar una API con ExpressJS que gestione el listado de alumnos de una materia.
// Guardar el nombre del alumno y tres notas en un arreglo interno. Verificar en la
// API al momento de crear/modificar que no se repitan alumnos con el mismo nombre.
// En el momento de consultar por las notas de un alumno indicar también el promedio
// y si está reprobado (promedio menor a 6) aprobado (promedio de 6 o 7) o
// promocionado (promedio de 8 o más). Este dato no debe ser guardado en el arreglo
// interno.

let Alumnos = [{id: 1, nombre: "Nazareno", nota1: 5, nota2: 8, nota3: 10}]

let nextId = 2;



app.get('/', (req, res) => {
  res.send('Ejercicio 2');
});

//GET

app.get("/alumnos", (req, res) => {

    const alumnosMensaje = Alumnos.map(alumno => {
        
    let mensaje = "";
    let promedio = (alumno.nota1 + alumno.nota2 + alumno.nota3) / 3;

        if (promedio < 6){
            mensaje = "Reprobado";
        } else if (promedio >= 6 && promedio < 8){
            mensaje = "Aprobado";
        } else if (promedio >= 8) {
            mensaje = "Promocionado";
        }

        let promedio2 = promedio.toFixed(2);
        

        return { ...alumno, promedio2, mensaje };
    });


  res.json({ success: true, data: alumnosMensaje });

});

// app.get('/productos/:id', (req, res) => {

// });

//POST

app.post("/alumnos", (req, res) => {
   
    const {nombre, nota1, nota2, nota3} = req.body;

    if(nombre == undefined || nota1 == undefined || nota2 == undefined || nota3 == undefined){
      return res.status(400).json({ success: false, message: "Faltan parametros" });
    }

    if (typeof nombre != "string" ){
      return res.status(400).json({ success: false, message: "Nombre invalido" });
    }

    if (nota1 < 0 || nota2 < 0 || nota3 < 0){
      return res.status(400).json({ success: false, message: "Solo numeros positivos"});
    }

    if (nota1 > 10 || nota2 > 10 || nota3 > 10){
      return res.status(400).json({ success: false, message: "La nota solo debe ser hasta 10"});
    }
  
    if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3)){
      return res.status(400).json({ success: false, message: "Solo parametros validos" });
    }

    //Hay que validar si ya existe alguno con ese nombre

    const validarEx = Alumnos.some(alumno => alumno.nombre.toLocaleLowerCase() === nombre.toLocaleLowerCase().trim());

    if (validarEx){
      return res.status(400).json({ success: false, message: "Ya existe alguien con ese nombre" });
    }

    const nuevoAlumno = {id: nextId++, nombre, nota1, nota2, nota3 }

    Alumnos.push(nuevoAlumno);

    res.status(201).json({ success: true, data: nuevoAlumno });

});

//PUT

app.put("/alumnos/:id", (req, res) => {
   
    const id = Number(req.params.id)

    if ( id <= 0 || isNaN(id) || !Number.isInteger(id)){
    return res.status(404).json({success: false, message: "Parametro invalido"});
  }

  let alumnoEncontrado  = Alumnos.find((a)=> a.id === id);

  if (!alumnoEncontrado){
    return res.status(404).json({success: false, message: "Alumno no encontrado"});
  }

  //Validamos body
  const {nombre, nota1, nota2, nota3} = req.body;

    if(nombre == undefined || nota1 == undefined || nota2 == undefined || nota3 == undefined){
      return res.status(400).json({ success: false, message: "Faltan parametros" });
    }

    if (typeof nombre != "string" ){
      return res.status(400).json({ success: false, message: "Nombre invalido" });
    }

    if (nota1 < 0 || nota2 < 0 || nota3 < 0){
      return res.status(400).json({ success: false, message: "Solo numeros positivos"});
    }

    if (nota1 > 10 || nota2 > 10 || nota3 > 10){
      return res.status(400).json({ success: false, message: "La nota solo debe ser hasta 10"});
    }
  
    if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3)){
      return res.status(400).json({ success: false, message: "Solo parametros validos" });
    }

    //Hay que validar si ya existe alguno con ese nombre

    const validarEx = Alumnos.filter(a => a.id !== id).some(alumno => alumno.nombre.toLocaleLowerCase() === nombre.toLocaleLowerCase().trim());

    if (validarEx){
      return res.status(400).json({ success: false, message: "Ya existe alguien con ese nombre" });
    }

  //Usare el metodo de atributo por atributo 

  alumnoEncontrado.nombre = nombre;
  alumnoEncontrado.nota1 = nota1;
  alumnoEncontrado.nota2 = nota2;
  alumnoEncontrado.nota3 = nota3; 

  res.json({success: true, data: alumnoEncontrado});

});



app.listen(port, () => {
  console.log(`Profe, debe dirigirse hacia http://localhost:${port}`);
});

