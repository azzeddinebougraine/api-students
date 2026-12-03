const express = require('express');
const cors = require('cors')
const app = express();

// // Middleware 1
// app.use((req, res, next) => {
//   console.log('Requête reçue !');
//   next();
// });

// // Middleware 2
// app.use((req, res, next) => {
//   res.status(201);
//   next();
// });

// // Middleware 3
// app.use((req, res, next) => {
//   res.json({ message: 'Requête bien traitée !' });
//   next();
// });

// // Middleware 4
// app.use((req, res, next) => {
//   console.log('Réponse envoyée avec succès !');
// });



app.use(cors())

// app.use('/api/students', (req, res, next) => {
//     const students = [
//         {
//             id: 1,
//             name: 'Ahmed',
//             age: 21,
        
//         },
//         {
//             id: 2,
//             name: 'Sara',
//             age: 22,
        
//         },
//         {
//             id: 3,
//             name: 'Kamal',
//             age: 20,
        
//         },
//     ]
//     res.status(200).json(students);
// });






app.use(express.json());

app.post('/api/students', (req, res, next) => {
console.log(req.body);
res.status(201).json({
    message: 'Objet créé !'
});
});

app.get('/api/students', (req, res, next) => {

    const students = [
        {
            id: 1,
            name: 'Ahmed',
            age: 21,
        
        },
        {
            id: 2,
            name: 'Sara',
            age: 22,
        
        },
        {
            id: 3,
            name: 'Kamal',
            age: 20,
        
        },
    ]
    res.status(200).json(students);

});

module.exports = app;