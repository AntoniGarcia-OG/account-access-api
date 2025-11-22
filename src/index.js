import "dotenv/config";

const PORT = process.env.PORT || 3000;

import app from "./app.js";

app.listen(PORT, () => {
  console.log("The RESTful API is now operational.");
});
