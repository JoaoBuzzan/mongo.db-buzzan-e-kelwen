
const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = "https://cloud.mongodb.com/v2/68a76f79274d691cad882192#/metrics/replicaSet/68a770a38ec3d62f33fbcf3a/explorer/sample_mflix://BuzzanKelwen@admin:<BuzzanKelwen>@kelwenebuzzan.ackb5qc.mongodb.net/?retryWrites=true&w=majority&appName=kelweneBuzzan";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    await client.close();
  }
}
run().catch(console.dir);
