// const express = require('express');
 
// const app = express();

// app.use(express.static('public/'))
// app.use(express.urlencoded({extended:true}));
// app.use(express.json())

// var url = require('url')

// const connection = require("./db/db");

// const empSchema = require('./model/employeScheme');
// const employeScheme = require('./model/employeScheme');


// app.get('/', (req, res) => {
//     res.render('home.ejs')
// })


// app.post('/saveform', async (req, res) => {
//     try {
//         const data = new employeScheme(req.body)

//         await data.save()
//         console.log("Data is saved in db");

//         res.redirect('/empdata')
//     } catch (error) {
//         console.log("Data is not saved in db", error);
//         res.status(500).send("Data is not saved db")
//     }
// })

// app.get('/empdata', async (req, res) => {
//     try {
//         const data = await empSchema.find()
//        const obj = {data:data}
//        res.render('empdata.ejs', obj)
//        console.log('data fetched successfully') 
//     } catch (error) {
//         console.log('data not fetched', error)
//     }
// })


// app.get('/delete/:id',async (req, res) => {
//     try {
//         const id = req.params.id;
//          await employeScheme.findByIdAndDelete(id);
//         res.redirect('/empdata');

//     } catch (error) {
//         res.send("failed to deleted", error);
//     }
// })


// app.get('/edit/:id', async (req, res) => {
//     var id = req.params.id;

//     const result = await empSchema.findById(id)

//     const obj = {data: result}

//     res.render('/edit', obj)
// })

// app.post('/updateemp/:id', async (req, res) => {
//     try {
//         const id = req.params.id;
//         await empSchema.findByIdAndUpdate(id,req.body)

//         res.redirect('/empdata');
//     } catch (error) {
//         console.log('update failed', error);
//         res.send('update failed')
//     }
// })

// const PORT = 4000;
// const HOST = '127.0.0.1';

// app.listen(PORT,HOST,()=>{
//     console.log(`http://${HOST}:${PORT}`);
// })


const express = require('express');
const app = express();

app.use(express.static('public/'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const connection = require("./db/db");
const empSchema = require('./model/employeScheme');
const employeScheme = require('./model/employeScheme');

app.set('view engine', 'ejs'); // ✅ ensure this line is present
app.set('views', './views'); // ✅ optional if your folder is named "views" in project root

// Home route
app.get('/', (req, res) => {
  res.render('home');
});

// Save form data
app.post('/saveform', async (req, res) => {
  try {
    const data = new employeScheme(req.body);
    await data.save();
    console.log("Data is saved in db");
    res.redirect('/empdata');
  } catch (error) {
    console.log("Data is not saved in db", error);
    res.status(500).send("Data is not saved db");
  }
});

// Fetch all employees
app.get('/empdata', async (req, res) => {
  try {
    const data = await empSchema.find();
    const obj = { data: data };
    res.render('empdata', obj);
    console.log('data fetched successfully');
  } catch (error) {
    console.log('data not fetched', error);
  }
});

// Delete employee
app.get('/delete/:id', async (req, res) => {
  try {
    const id = req.params.id;
    await employeScheme.findByIdAndDelete(id);
    res.redirect('/empdata');
  } catch (error) {
    console.log("Failed to delete:", error);
    res.status(500).send("Failed to delete");
  }
});

// Edit employee (load form)
app.get('/edit/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const result = await empSchema.findById(id);

    if (!result) {
      return res.status(404).send("Employee not found");
    }

    res.render("edit.ejs", { emp: result }); // ✅ Correct variable name and path
  } catch (error) {
    console.log("Error loading edit page:", error);
    res.status(500).send("Internal Server Error");
  }
});


// Update employee
app.post('/updateemp/:id', async (req, res) => {
  try {
    const id = req.params.id;
    await empSchema.findByIdAndUpdate(id, req.body);
    console.log("Employee updated successfully");
    res.redirect('/empdata');
  } catch (error) {
    console.log('Update failed', error);
    res.send('Update failed');
  }
});

const PORT = 4000;
const HOST = '127.0.0.1';

app.listen(PORT, HOST, () => {
  console.log(`http://${HOST}:${PORT}`);
});
