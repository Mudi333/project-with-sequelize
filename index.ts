import express from "express";
import Product from "./models/products"; 
import db from './utils/db';

const app = express();
app.use(express.json());


app.get("/testing", async (req, res, next) => {
  res.json({ message: "API is working" });
});

// sync
await db.sync({ force: true }); // drop all tables and recreate them
// await db.sync({ alter: true });






// route
/* ------------- get all products ------------- */
app.get("/api/products", async (req, res, next) => {
  try {
    const products = await Product.findAll();
    res.json({ products });
  } catch (error) {
    next(error);
  }
});


/* ------------ get products by id ------------ */
app.get("/api/products/:pid", async (req, res, next) => {
  const { pid } = req.params;

  try {
    const result = await Product.findByPk(pid);
    if (!result) throw new Error("There is no product with given pid");
    res.json({ result });
  } catch (error) {
    next(error);
  }
});


/* ------------ create new product ------------ */
// app.post("/api/products", async (req, res, next) => {
//     try {
        
//         const { title, price, desc, category } = req.body;

//         const result = await Product.create({ title, price, desc, category });
//         // const newProduct = new Product({ title, price, desc, category })
//         // const result = await newProduct.save();
//         res.status(201).json({result})

//     } catch (error) {
//         next(error)
//     }
// })

app.post("/api/products", async (req, res, next) => {
  console.log("POST /api/products hit");
  console.log("Headers:", req.headers);
  console.log("Body:", req.body);
  try {
    const { title, price, desc, category } = req.body || {};
    const product = await Product.create({ title, price, desc, category });
    res.status(201).json({ data: product });
  } catch (err) {
    console.error("Create error:", err);
    next(err);
  }
});




/* ---------- update a product by id ---------- */
app.patch("/api/products/:pid", async (req, res, next) => {
  const { pid } = req.params;

  try {
    const product = await Product.findByPk(pid);
    if (!product) {
      throw new Error("There is no product with given pid");
    }

    // product.price = req.body.price;
    // for (let key in req.body) {
    //   product[key] = req.body[key]; // product['price'] = req.body['price'];   prodcut['desc'] = req.body['desc'];
    // }
    // const result = await product.save();


    const result = await Product.update(
      { price: req.body.price, desc: req.body.desc },
      { where: { id: pid } }
    );
      
    res.status(200).json({ result });
  } catch (error) {
    next(error);
  }
});


/* ---------- delete a product by id ---------- */
app.delete('/api/products/:pid', async (req, res, next) => {
    const { pid } = req.params;

    try {
        const product = await Product.findByPk(pid);
        if (!product) {
          throw new Error("There is no product with given pid");
        }

        const result = await Product.destroy({where: {id: pid}})
        // const result = await product.destroy();
        res.status(200).json({result})

    } catch (error) {
        next(error)
    }
})





/* ------------ get products by id ------------ */
app.get("/api/products/:pid", async (req, res, next) => {
  const { pid } = req.params;

  try {
    const result = await Product.findByPk(pid);
    if (!result) throw new Error("There is no product with given pid");
    res.json({ result });
  } catch (error) {
    next(error);
  }
});



// error handler
app.use((req, res, next) => {
    const err = new Error('route not defined!');
    err.status = 404;

    next(err);
})

app.use((err, req, res, next) => {
  if (err) {
    res.status(err.status || 500).json({
      error: err.message,
    });
  }

  next();
});

const port = process.env.PORT || 5005;
app.listen(port, () =>
  console.log(`🚀 server is up on: http://localhost:${port}`));