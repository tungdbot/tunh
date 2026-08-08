const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

// =====================================
// THAY BẰNG API GDPS CỦA BẠN
// =====================================

const GDPS_API = "https://g6300.ps.fhgdps.com";

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// =====================================
// SERVER STATUS
// =====================================

app.get("/api/status", async (req, res) => {
    try {
        const response = await fetch(`${GDPS_API}/status`);

        if (!response.ok) {
            throw new Error("GDPS offline");
        }

        const data = await response.json();

        res.json({
            online: true,
            data
        });

    } catch (error) {

        res.json({
            online: false,
            message: "GDPS đang offline"
        });
    }
});

// =====================================
// PLAYER
// =====================================

app.get("/api/player/:username", async (req, res) => {

    try {

        const username =
            encodeURIComponent(req.params.username);

        const response = await fetch(
            `${GDPS_API}/player/${username}`
        );

        if (!response.ok) {
            return res.status(404).json({
                error: "Không tìm thấy người chơi"
            });
        }

        const data = await response.json();

        res.json(data);

    } catch (error) {

        res.status(500).json({
            error: "Không thể kết nối GDPS"
        });

    }
});

// =====================================
// LEADERBOARD
// =====================================

app.get("/api/leaderboard", async (req, res) => {

    try {

        const response =
            await fetch(`${GDPS_API}/leaderboard`);

        if (!response.ok) {
            throw new Error("Leaderboard error");
        }

        const data = await response.json();

        res.json(data);

    } catch (error) {

        res.status(500).json({
            error: "Không thể lấy leaderboard"
        });

    }
});

// =====================================
// RECENT LEVELS
// =====================================

app.get("/api/levels", async (req, res) => {

    try {

        const response =
            await fetch(`${GDPS_API}/levels`);

        if (!response.ok) {
            throw new Error("Levels error");
        }

        const data = await response.json();

        res.json(data);

    } catch (error) {

        res.status(500).json({
            error: "Không thể lấy levels"
        });

    }
});

// =====================================
// START
// =====================================

app.listen(PORT, () => {

    console.log("");
    console.log("================================");
    console.log("       GDPS WEBSITE");
    console.log("================================");
    console.log(`Website: http://localhost:${PORT}`);
    console.log("================================");

});