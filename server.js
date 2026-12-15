const express = require("express");
const mongoose = require("mongoose");
const server = express();
server.use(express.json());

mongoose
  .connect("mongodb://localhost:27017/boutique")
  .then(() => {
    console.log("mongodb connecté");
  })
  .catch((error) => {
    console.log(error);
  });

const produitschema = new mongoose.Schema({
  nom: {
    type: String,
    required: true,
  },
  prix: {
    type: Number,
  },
});

// document : element ou bien piece données
// collection : liste mtaa les elements

const produit = mongoose.model("Produit", produitschema);

// le model il représense la collection

// server.get("/produit", (requete, reponse) => {
//   produit
//     .find()
//     .then((data) => {
//       console.log(data);

//       reponse.status(200).json(data);
//     })
//     .catch((error) => {
//       console.log(error);
//       reponse.status(500).send("fama mochkla")

//     });
// });

server.get("/produit", async (requete, reponse) => {
  try {
    let data = await produit.find();

    reponse.status(200).json(data);
  } catch (error) {
    console.log(error);
    reponse.status(500).send("fama mochkla");
  }
});

server.post("/produit", async (requete, reponse) => {
  try {
    await produit.create(requete.body);

    reponse.status(201).send("données enregistré");
  } catch (error) {
    reponse.status(500).send("ilya un probléme");
  }
});

server.delete("/produit/:id", async (requete, reponse) => {
  try {
    console.log(requete.params);

    let identifiant = requete.params.id;
    await produit.findByIdAndDelete(identifiant);

    reponse.status(200).send("données supprimé");
  } catch (error) {
    reponse.status(500).send("ilya un probléme");
  }
});

server.get("/produit/:id", async (requete, reponse) => {
  try {
    let identifiant = requete.params.id;
    let data = await produit.findById(identifiant);

    reponse.status(200).json(data);
  } catch (error) {
    console.log(error);
    reponse.status(500).send("fama mochkla");
  }
});

server.put("/produit/:amine", async (requete, reponse) => {
  try {
    console.log(requete.params);
    console.log(requete.body);

    let identifiant = requete.params.amine;
    await produit.findByIdAndUpdate(identifiant, requete.body);

    reponse.status(200).send("données modifié");
  } catch (error) {
    reponse.status(500).send("fama mochkla");
  }
});

// async => bech nkolou rahi function hedhi asynchrone
// await =>

server.listen(3200, () => {
  console.log("server yrunni");
});
