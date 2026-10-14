const express = require ('express');
const cors = require('cors');
const {MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express();
const port = process.env.PORT || 3000;


//middleware
app.use(cors());
app.use(express.json())


//smartdbRohan
//pass= rohan259705#@!
// const uri = "mongodb+srv://smartdbRohan:mf2QZ5ZrfzsCrwex@cluster0.vyznij5.mongodb.net/?appName=Cluster0";
// const uri = "mongodb+srv://shamimrohan15_db_user:Pmg6HoOhHUO4k0Zx@cluster0.q2ajl0t.mongodb.net/?appName=Cluster0";
const uri = "mongodb+srv://shamimrohan15_db_user:Pmg6HoOhHUO4k0Zx@cluster0.vqvnf6k.mongodb.net/?appName=Cluster0";


const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

app.get('/',(req, res) =>{
    res.send('Smart server is running')
})


async function run (){
    try{
        await client.connect();


        const db = client.db('smart_db');
        const productsCollection = db.collection('product')

// get
        app.get('/products', async(req,res) =>{
            const cursor = productsCollection.find();
            const result = await cursor.toArray();
            res.send(result)
        });

        app.get('/products/:id', async(req, res) =>{
            const id = req.params.id;
            const query = {_id: new ObjectId(id)}
            const result = await productsCollection.findOne(query);
            res.send(result);
        })


// post
        app.post('/products', async(req, res) =>{
            const newProduct = req.body;
            const result = await productsCollection.insertOne(newProduct);
            res.send(result);

        })

// patch
        app.patch('/products/:id', async(req, res) =>{
            const id = req.params.id;
            const updatedProduct = req.body;
            const query = {_id: new ObjectId(id)}
            const update ={
                $set:{
                    name:updatedProduct.name,
                    price:updatedProduct.price
                }
            }
            const result = await productsCollection.updateOne(query.update);
            res.send(result)
        })


// delete
        app.delete('/products/:id', async(req, res) =>{
            const id = req.params.id;
            const query = {_id: new ObjectId(id)}
            const result = await productsCollection.deleteOne(query);
            res.send(result)
        })

        await client.db("admin").command({ping: 1});
        console.log("Pinged your deployment. you successfully connected to MOngoDB!");
    }
    finally{

    }
}
run().catch(console.log)

app.listen(port,()=>{
    console.log(`Smart server is running on port : ${port}`)
})


// client.connect()
// .then(() => {
//     app. listen(port, () =>{
//         console.log(`Smart serveris running now on port:${port}`)
//     })
// })
// .catch(console.dir)