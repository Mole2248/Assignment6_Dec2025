const express = require("express");
const app = express();
const port = 3055;

app.get("/", (req, res) => {
  res.send("Hello from Express");
});


app.get("/api/time", (req, res) => 
    {
        res.json({ time: new Date().toISOString() } );
    
    }

);

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
}
);