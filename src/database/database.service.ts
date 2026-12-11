import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {createPool} from 'mysql2/promise' 

@Injectable()
export class DatabaseService {
  readonly pool;

  constructor(private readonly config: ConfigService) {
    this.pool = createPool({
      host: this.config.get<string>('DB_HOST'),
      port: Number(this.config.get('DB_PORT') ?? 3306),
      user: this.config.get<string>('DB_USER'),
      password: this.config.get<string>('DB_PASSWORD') ?? '',
      database: this.config.get<string>('DB_DATABASE'),

      waitForConnections: true,
      connectionLimit: 10,
    });
  }
}
