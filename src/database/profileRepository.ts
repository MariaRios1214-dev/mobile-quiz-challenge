import { database } from './database';

import { Profile } from '../models/Profile';

export function getProfile(): Profile | null {
  const result = database.getFirstSync<Profile>(
    'SELECT * FROM profile WHERE id = 1'
  );

  return result ?? null;
}

export function saveProfile(
  profile: Omit<Profile, 'id'>
) {
  const existingProfile = getProfile();

  if (existingProfile) {
    database.runSync(
      `
      UPDATE profile
      SET name = ?, nickname = ?, avatar = ?
      WHERE id = 1
      `,
      profile.name,
      profile.nickname,
      profile.avatar
    );

    return;
  }

  database.runSync(
    `
    INSERT INTO profile (
      id,
      name,
      nickname,
      avatar
    )
    VALUES (1, ?, ?, ?)
    `,
    profile.name,
    profile.nickname,
    profile.avatar
  );
}