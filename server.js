import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { initializeApp, cert } from "firebase-admin/app";

dotenv.config();

if (!process.env.FIREBASE_SERVICE_ACCOUNT) {
    throw new Error("FIREBASE_SERVICE_ACCOUNT is missing.");
}

const serviceAccount = JSON.parse(
    process.env.FIREBASE_SERVICE_ACCOUNT
);

initializeApp({
    credential: cert(serviceAccount)
});

const adminAuth = getAuth();
const adminDb = getFirestore();

async function verifyUser(req, res, next) {
    try {
        const token = req.headers.authorization;

        if (!token) {
            return res.status(401).json({
                error: "User is not authenticated."
            });
        }

        const userToken = token.replace("Bearer ", "");
        const user = await adminAuth.verifyIdToken(userToken);

        req.user = user;

        next();

    } catch (error) {
        res.status(401).json({
            error: "Invalid authentication token."
        });
    }
}

const app = express();

app.use(cors());
app.use(express.json());

app.post("/api/career-advice", async function (req, res) {

    try {

        const userMessage = req.body.message;

        if (!userMessage || userMessage.trim() === "") {
            return res.status(400).json({
                error: "Please enter a question."
            });
        }

        const response = await fetch(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + process.env.OPENROUTER_API_KEY
                },

                body: JSON.stringify({
                    model: "openai/gpt-oss-20b",

                    messages: [
                        {
                            role: "system",
                            content: "You are CareerBloom AI, a helpful career guidance assistant. Give clear, practical and concise advice about careers, skills, education, job searching and career development."
                        },
                        {
                            role: "user",
                            content: userMessage
                        }
                    ]
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            console.error(data);

            return res.status(500).json({
                error: "The AI service could not process your request."
            });
        }

        const answer =
            data.choices?.[0]?.message?.content ||
            "Sorry, I could not generate a response.";

        res.json({
            answer: answer
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Something went wrong while connecting to the AI."
        });
    }

});

app.post("/api/activity-completed", verifyUser, async function (req, res) {

    try {

        const metric = req.body.metric;
const eventId = req.body.eventId;

if (!metric || !eventId) {
    return res.status(400).json({
        error: "Metric and event ID are required."
    });
}

const user = req.user;

        const trophyResponse = await fetch(
    "https://api.trophy.so/v1/metrics/" + metric + "/event",
    {
        method: "POST",
        headers: {
            "X-API-KEY": process.env.TROPHY_API_KEY,
            "Idempotency-Key": eventId,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            user: {
                id: user.uid,
                email: user.email,
                tz: "Europe/London"
            },
            value: 1
        })
    }
);

const trophyData =
    await trophyResponse.json();

console.log(
    "Trophy status:",
    trophyResponse.status
);

console.log(
    "Trophy response:",
    trophyData
);

if (!trophyResponse.ok) {

    return res.status(500).json({
        error: "Trophy event failed.",
        trophy: trophyData
    });
}

if (trophyData.points?.xp?.total !== undefined) {

    await adminDb
        .collection("users")
        .doc(user.uid)
        .update({
            xp: trophyData.points.xp.total
        });
}

        res.json({
    message: "Trophy event recorded.",
    xpAdded: trophyData.points?.xp?.added || 0,
    xpTotal: trophyData.points?.xp?.total || 0
});

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Something went wrong."
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", function () {
    console.log(`CareerBloom AI backend running on port ${PORT}`);
});
