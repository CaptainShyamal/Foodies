const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const neo4j = require("neo4j-driver");

const app = express();
app.use(cors());
app.use(bodyParser.json());


const driver = neo4j.driver(
  "neo4j+s://3f337274.databases.neo4j.io",
  neo4j.auth.basic("3f337274", "fWXRjAdQSRn4DVPyBCfMGBSSRjp76pfP3eji-M8bfUE")
);

// Add user + relationship
app.post("/addUser", async (req, res) => {
  const { name, food } = req.body;

  const session = driver.session();

  try {
    await session.run(
      `
      MERGE (u:User {name: $name})
      MERGE (r:Restaurant {name: $food})
      MERGE (u)-[:ORDERED]->(r)
      `,
      { name, food }
    );

    res.send("User added to Neo4j");
  } catch (err) {
    res.send(err);
  } finally {
    await session.close();
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));