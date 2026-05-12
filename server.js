const express = require('express');

const path = require('path');

const{open} = require('sqlite');

const sqlite3 = require('sqlite3');

const app = express();

const dbPath=path.join(__dirname, 'simpleTodoes.db');

app.use(express.json());

const cors = require('cors');

app.use(cors())


let db;

const intializeDbAndServer = async() =>{
    try{
        db =  await open({
            filename:dbPath,
            driver:sqlite3.Database
        })


        app.listen(4000,()=>{
            console.log("Server has started on port 4000");
        })
    }
    catch(e){
        console.log(e.message)
        process.exit(1)
    }
}


intializeDbAndServer();


app.get('/todos',async (request,response)=>{
    const getTodos = `SELECT * FROM todos;`
    const todos = await db.all(getTodos)
    response.send(todos)
})


app.delete('/todos/:id',async (request,response)=>{
    const {id} = request.params;
    const deleteQuery = `DELETE FROM todos WHERE id=${id};`;
    await db.run(deleteQuery);
    response.send("Todo Deleted")
})


app.post('/todos/' , async (request,response)=>{
    const {title} = request.body;
    const postQuery = `INSERT INTO todos (title) VALUES('${title}');`;
      await db.run(postQuery);
      response.send("Todo Added Successfully");
})