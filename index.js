const express = require ('express');
const cors = require('cors');
require('dotenv').config()
const {MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express();
const port = process.env.PORT || 3000;
console.log(process.env)


//middleware
app.use(cors());
app.use(express.json())




// const uri = "mongodb+srv://shamimrohan15_db_user:Pmg6HoOhHUO4k0Zx@cluster0.q2ajl0t.mongodb.net/?appName=Cluster0";
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.vqvnf6k.mongodb.net/?appName=Cluster0`;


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
        const bidsCollection = db.collection('bids');
        const userCollecton = db.collection('user');

        // USERS API
        app.post('/users', async(req, res) =>{
            const newUser = req.body;
            const query = { email: newUser.email }
            const existingUser = await userCollecton.findOne(query);
            if(existingUser){
                res.send({message:'user already ecits. do not need to insert again'})
            }
            else{
                  const result = await userCollecton.insertOne(newUser);
            res.send(result);
            }
          
        })

// PRODUCT APIS
        app.get('/products', async(req,res) =>{
            // const projectFields = {title: 1, price_min: 1, price_max: 1, image: 1}
            // const cursor = productsCollection.find().sort({price_min: -1}).skip(2).limit(2).project(projectFields);

            console.log(req.query)
            const email = req.query.email;
            const query = {}
            if(email){
                query.email = email;
            }


            const cursor = productsCollection.find(query);
            const result = await cursor.toArray();
            res.send(result)
        });

//      LATEST PRODUCTS
        app.get('/latest-products', async(req, res) =>{
            const cursor = productsCollection. find().sort({created_at: -1}).
            limit(6);
            const result = await cursor.toArray();
            res.send(result);
        })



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
            const result = await productsCollection.updateOne(query,update);
            res.send(result)
        })


// delete
        app.delete('/products/:id', async(req, res) =>{
            const id = req.params.id;
            const query = {_id: new ObjectId(id)}
            const result = await productsCollection.deleteOne(query);
            res.send(result)
        })


        // dids related appis
            app.get('/bids', async(req, res) =>{
                const email = req.query.email;
                const query = {};
                if(email){
                    query.buyer_email = email;
                }
                const cursor = bidsCollection.find(query);
                const result = await cursor.toArray();
                res.send(result);
            })


            app.get('/products/bids/:productId', async(req, res) =>{
                const productId = req.params.productId;
                const query ={product:productId}
                const cursor = bidsCollection.find(query).sort({bid_price:-1})
                const result = await cursor.toArray();
                res.send(result);
            })

            app. get('bids', async(req, res) =>{

                const query = {};
                if(query.email){
                    query.buyer_email = email;
                }
                const cursor = bidsCollection.find(query);
                const result = await cursor.toArray();
                res.send(result);
            })

            app.post('/bids', async(req, res) =>{
                const newBid = req.body;
                const result = await bidsCollection.insertOne(newBid);
                res.send(result);
            })

            app.delete('/bids/:id', async (req, res) =>{
                const id = req.params.id;
                const query = {_id: new ObjectId(id)}
                const result = await bidsCollection.deleteOne(query);
                res.send(result);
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