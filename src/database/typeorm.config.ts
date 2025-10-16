import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { DataSource, DataSourceOptions } from 'typeorm';
import { User } from '../entities/user.entity';
import { Status } from '../entities/status.entity';

export const createTypeOrmOptions = (config: ConfigService): TypeOrmModuleOptions => ({
  type: 'postgres',
  host: config.get<string>('DB_HOST', 'localhost'),
  port: parseInt(config.get<string>('DB_PORT', '5432'), 10),
  username: config.get<string>('DB_USER', 'postgres'),
  database: config.get<string>('DB_NAME', 'social_media'),
  entities: [User, Status],
  synchronize: false,
});

export const createDataSourceOptions = (env: NodeJS.ProcessEnv): DataSourceOptions => ({
  type: 'postgres',
  host: env.DB_HOST || 'localhost',
  port: parseInt(env.DB_PORT || '5432', 10),
  username: env.DB_USER || 'postgres',
  database: env.DB_NAME || 'social_media',
  entities: [User, Status],
  synchronize: false,
  migrations: ['src/migrations/*.{ts,js}'],
});

export const AppDataSource = new DataSource(createDataSourceOptions(process.env));


