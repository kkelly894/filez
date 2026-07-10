import db from "#db/client";

export async function getFiles() {
  const sql = `
    SELECT files.*, folders.name AS folder_name FROM files
    JOIN folders ON files.folder_id = folders.id;
    `;

  const { rows: files } = await db.query(sql);

  return files;
}

export async function createFile(file) {
  const sql = `
    INSERT INTO files(name, size, folder_id)
    VALUES ($1, $2, $3)
    RETURNING*; 
    `;

  const {
    rows: [newFile],
  } = await db.query(sql, [file.name, file.size, file.folder_id]);

  return newFile;
}
