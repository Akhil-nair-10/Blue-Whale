import "dotenv/config";

import app from "./src/app.js";

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log("--------------------------------");
    console.log("       BLUEWHALE BACKEND");
    console.log("--------------------------------");
    console.log(`Server running on port ${PORT}`);
    console.log(`Model: ${process.env.GEMINI_MODEL}`);
    console.log("--------------------------------");
});