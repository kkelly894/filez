import db from "#db/client";

export async function getFolders() {
  const sql = `
    SELECT * FROM folders;`;

  const { rows: folders } = await db.query(sql);

  return folders;
}

export async function getFolder(id) {
  const sql = `
    SELECT folders.*, json_agg(files.*) FILTER (WHERE files.id IS NOT NULL) AS files
    FROM folders LEFT JOIN files ON folders.id = files.folder_id WHERE folders.id = $1 GROUP BY folders.id;

    `;

  const {
    rows: [folder],
  } = await db.query(sql, [id]);

  return folder;
}
// creating an exported asynchronous function to make new folders, using sql 'placeholders'

export async function createFolder(folder) {
  const sql = `
    INSERT INTO folders(name)
    VALUES($1)
    RETURNING *;
    `;

  const {
    rows: [newFolder],
  } = await db.query(sql, [folder.name]);

  return newFolder;
}
