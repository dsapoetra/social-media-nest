import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitSchema1760608000000 implements MigrationInterface {
  name = 'InitSchema1760608000000'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE TABLE IF NOT EXISTS "users" (
      "id" SERIAL PRIMARY KEY,
      "username" VARCHAR NOT NULL,
      "email" VARCHAR NOT NULL UNIQUE,
      "passwordHash" VARCHAR NOT NULL
    )`);

    await queryRunner.query(`CREATE TABLE IF NOT EXISTS "statuses" (
      "id" SERIAL PRIMARY KEY,
      "status" VARCHAR NOT NULL,
      "created_at" TIMESTAMPTZ NOT NULL DEFAULT now(),
      "userId" INTEGER NOT NULL REFERENCES "users"("id") ON DELETE CASCADE
    )`);

    await queryRunner.query(`CREATE INDEX IF NOT EXISTS idx_users_email ON "users" ("email")`);
    await queryRunner.query(`CREATE INDEX IF NOT EXISTS idx_statuses_user ON "statuses" ("userId")`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "statuses"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "users"`);
  }
}


