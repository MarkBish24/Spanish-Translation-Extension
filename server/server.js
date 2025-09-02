import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import { getTranslation, saveTranslation } from "./dbUtils";

dotenv.config();

const app = express();
app.use(express.json());

app.post();
