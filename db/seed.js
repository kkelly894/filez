import db from "#db/client";
import { createFolder } from "./queries/folders.js";
import { createFile } from "./queries/files.js";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  const pokemon = await createFolder({
    name: "Pokemon",
  });

  await createFile({
    name: "Pikachu.pdf",
    size: 420,
    folder_id: pokemon.id,
  });

  await createFile({
    name: "Togepi.pdf",
    size: 185,
    folder_id: pokemon.id,
  });
  await createFile({
    name: "Mimikyu.txt",
    size: 530,
    folder_id: pokemon.id,
  });
  await createFile({
    name: "Articuno.txt",
    size: 932,
    folder_id: pokemon.id,
  });
  await createFile({
    name: "Mew.docx",
    size: 129,
    folder_id: pokemon.id,
  });
  await createFile({
    name: "Charmander.pdf",
    size: 1019,
    folder_id: pokemon.id,
  });

  const bands = await createFolder({
    name: "Bands",
  });

  await createFile({
    name: "Ritt Momney",
    size: 100,
    folder_id: bands.id,
  });
  await createFile({
    name: "Winyah",
    size: 100,
    folder_id: bands.id,
  });
  await createFile({
    name: "SOFI TUKKER",
    size: 100,
    folder_id: bands.id,
  });
  await createFile({
    name: "Marques Martin",
    size: 100,
    folder_id: bands.id,
  });
  await createFile({
    name: "Warren G",
    size: 100,
    folder_id: bands.id,
  });
  await createFile({
    name: "Chill Bump",
    size: 100,
    folder_id: bands.id,
  });

  const favoriteFoods = await createFolder({
    name: "Favorite Foods",
  });

  await createFile({
    name: "My Dads Familys Beef Stroganoff",
    size: 119,
    folder_id: favoriteFoods.id,
  });
  await createFile({
    name: "My Maternal Grandmas Peanut Butter Pie",
    size: 602,
    folder_id: favoriteFoods.id,
  });
  await createFile({
    name: "Maple Bacon Bars",
    size: 312,
    folder_id: favoriteFoods.id,
  });
  await createFile({
    name: "Pepperoni & Pineapple Pizza",
    size: 807,
    folder_id: favoriteFoods.id,
  });
  await createFile({
    name: "Any Kind of Street Food",
    size: 119,
    folder_id: favoriteFoods.id,
  });
}
