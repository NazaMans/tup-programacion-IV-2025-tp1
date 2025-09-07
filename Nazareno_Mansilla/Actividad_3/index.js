import express from "express";

const app = express();
const port = 3000;

app.use(express.json());

// Desarrollar una API con ExpressJS de un listado de tareas completadas o por
// completar. Guardar el nombre de la tarea y si fue completada o no en un arreglo
// interno. Verificar en la API al momento de crear que no se repitan tareas con el
// mismo nombre. Agregar un filtro que devuelva tareas completadas o sin completar

let Tareas = [

    {id: 1, tarea: "Sacar un 8 en programacion", completado: false}

]

let nextId = 2;

app.get('/', (req, res) => {
  res.send('Ejercicio 3');
});

//GET

// app.get("/tareas", (req, res) => {

//   res.json({ success: true, data: Tareas });

// });

//GET Filtro

app.get("/tareas", (req, res) => {

    let tareasFiltradas = [...Tareas];
  const estadoTarea = req.query.estadoTarea;

    if (estadoTarea === "true") {

    tareasFiltradas = tareasFiltradas.filter(t => t.completado === true);

  } else if (estadoTarea === "false") {

    tareasFiltradas = tareasFiltradas.filter(t => t.completado === false);

  }

  res.json({ success: true, data: tareasFiltradas });

});

//POST
app.post("/tareas", (req, res) => {

    const {tarea, completado} = req.body;

    if (!isNaN(tarea) || tarea == undefined || completado == undefined){
      return res.status(400).json({ success: false, message: "Parametros invalidos" });
    }

    if (typeof completado != "boolean"){
      return res.status(400).json({ success: false, message: "Completado solo debe ser true o false" });
    }

    const validarEx = Tareas.some(t => t.tarea.toLocaleLowerCase() === tarea.toLocaleLowerCase());

    if (validarEx){
      return res.status(400).json({ success: false, message: "Ya existe esa tarea" });
    }

    const nuevaTarea  = {
        id: nextId++,
        tarea: tarea,
        completado: completado
    };

    Tareas.push(nuevaTarea);

    res.json({success: true, data: nuevaTarea});

});

//PUT por las dudas

app.put("/tareas/:id", (req, res) => {
   
    const id = Number(req.params.id)

    if ( id <= 0 || isNaN(id) || !Number.isInteger(id)){
    return res.status(404).json({success: false, message: "Parametro invalido"});
  }

  let tareaEncontrado  = Tareas.find((t)=> t.id === id);

  if (!tareaEncontrado){
    return res.status(404).json({success: false, message: "Tarea no encontrada"});
  }

  //Validamos body
  const {tarea, completado} = req.body;

  if (!isNaN(tarea) || tarea == undefined || completado == undefined){
      return res.status(400).json({ success: false, message: "Parametros invalidos" });
    }

    if (typeof completado != "boolean"){
      return res.status(400).json({ success: false, message: "Completado solo debe ser true o false" });
    }
  
    
  //Usare el metodo de atributo por atributo 

  tareaEncontrado.tarea = tarea;
  tareaEncontrado.completado = completado;

  res.json({success: true, data: tareaEncontrado});

});

app.listen(port, () => {
  console.log(`Profe, debe dirigirse hacia http://localhost:${port}`);
});

