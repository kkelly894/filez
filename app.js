import express from "express";

import { getFiles, createFile } from "#db/queries/files";
import { getFolders, getFolder } from "#db/queries/folders";

const app = express();

app.use(express.json());

app.get("/files", async (req, res, next) => {
  try {
    const files = await getFiles();

    res.send(files);
  } catch (error) {
    next(error);
  }
});

app.get("/folders", async (req, res, next) => {
  try {
    const folders = await getFolders();

    res.send(folders);
  } catch (error) {
    next(error);
  }
});

app.get("/folders/:id", async (req, res, next) => {
  try {
    const folder = await getFolder(req.params.id);

    if (!folder) {
      return res.status(404).send("Folder not found.");
    }

    res.send(folder);
  } catch (error) {
    next(error);
  }
});

app.post("/folders/:id/files", async (req, res, next) => {
  try {
    const folder = await getFolder(req.params.id);

    if (!folder) {
      return res.status(404).send("Folder not found.");
    }

    if (!req.body) {
      return res.status(400).send("Request body is required.");
    }

    if (!req.body.name || !req.body.size) {
      return res.status(400).send("Name and size are required.");
    }

    const file = await createFile({
      name: req.body.name,
      size: req.body.size,
      folder_id: req.params.id,
    });

    res.status(201).send(file);
  } catch (error) {
    next(error);
  }
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).send("Something went wrong.");
});

export default app;
