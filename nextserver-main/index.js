const cors = require("cors");
require("dotenv").config();
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const uri = process.env.MONGO_URI;
const express = require("express");

const app = express();

// middleware
app.use(express.json());
app.use(cors());

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

app.get("/", (req, res) => {
  res.send({ messsage: "server listening.." });
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    // await client.connect();

    const product = client.db("GreenThumb").collection("Productss");

    app.post("/product", async (req, res) => {
      try {
        const data = req.body;
        console.log(data);
        const result = await product.insertOne(data);

        res.status(200).json({
          messsage: "product added success",
          data: result,
        });
      } catch (error) {
        console.log(error);
      }
    });

    app.get("/product", async (req, res) => {
      const result = await product.find().toArray();

      res.send(result);
    });

    app.get("/product/:id", async (req, res) => {
      const result = await product
        .find({ _id: new ObjectId(req.params.id) })
        .toArray();

      res.send(result);
    });

    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}

app.listen(8000, () => {
  console.log("server listening..");
});

run().catch(console.dir);
