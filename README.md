# API RESTful de Tareas con Node.js y Express

## Descripción

API que permite gestionar tareas mediante operaciones CRUD. Los datos se almacenan en memoria (array).  
Desarrollada con Node.js y Express como parte de la evaluación del curso Programación Back End.

## Instalación y ejecución

```bash
npm install
node index.js

El servidor correrá en http://localhost:3000




Pruebas realizadas

1. GET /api/tasks – Listar tareas
curl http://localhost:3000/api/tasks
{"success":true,"data":[{"id":1,"titulo":"Aprender Node.js","descripcion":"Estudiar fundamentos","completada":false},{"id":2,"titulo":"Hacer la compra","descripcion":"Leche, huevos, pan","completada":true}]}%                                                                                            



2. POST /api/tasks – Crear tarea válida
    curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Estudiar Express","descripcion":"Repasar middleware y rutas","completada":false}'
{"success":true,"message":"Tarea creada","data":{"id":3,"titulo":"Estudiar Express","descripcion":"Repasar middleware y rutas","completada":false}}%                                                    
                                


3. PUT /api/tasks/1 – Actualizar tarea
curl -X PUT http://localhost:3000/api/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"completada":true, "titulo":"Aprendiendo Node"}'
{"success":true,"message":"Tarea actualizada","data":{"id":1,"titulo":"Aprendiendo Node","descripcion":"Estudiar fundamentos","completada":true}}%                                                      



4. DELETE /api/tasks/3 – Eliminar tarea
curl -X DELETE http://localhost:3000/api/tasks/3
{"success":true,"message":"Tarea eliminada","data":{"id":3,"titulo":"Estudiar Express","descripcion":"Repasar middleware y rutas","completada":false}}%                                                 



5. Error 400 – Crear tarea sin título
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"descripcion":"Falta el titulo"}'
{"success":false,"message":"El campo titulo es obligatorio y debe ser texto"}%                      



6. Error 404 – Obtener tarea inexistente
curl http://localhost:3000/api/tasks/999
{"success":false,"message":"Tarea no encontrada"}%                                                  


Códigos de estado implementados
200 OK – Operaciones exitosas GET, PUT, DELETE
201 Created – Tarea creada correctamente
400 Bad Request – Datos inválidos o faltantes
404 Not Found – Recurso no encontrado

