import { db } from "../db/database";

export function insertPhoto(title, imageUri, latitude, longitude) {
  const stmt = db.prepareSync(`
    INSERT INTO photos (title, image_uri, latitude, longitude, created_at)
    VALUES ($title, $image_uri, $latitude, $longitude, $created_at)
  `);

  try {
    stmt.executeSync({
      $title: title,
      $image_uri: imageUri,
      $latitude: latitude,
      $longitude: longitude,
      $created_at: new Date().toISOString(),
    });
  } finally {
    stmt.finalizeSync(); 
  }
}

export function listPhotos() {
  return db.getAllSync(`
    SELECT id, title, image_uri, latitude, longitude, created_at
    FROM photos
    ORDER BY created_at DESC
  `);
}

export function deletePhoto(id) {
  db.runSync(`DELETE FROM photos WHERE id = ?`, [id]);
}

export function searchPhotosByTitle(term) {
  return db.getAllSync(`
    SELECT id, title, image_uri, latitude, longitude, created_at
    FROM photos
    WHERE title LIKE ?
    ORDER BY created_at DESC
  `, [`%${term}%`]);
}

export function updatePhotoTitle(id, newTitle) {
  db.runSync(
    `UPDATE photos SET title = ? WHERE id = ?`,
    [newTitle, id]
  );
}