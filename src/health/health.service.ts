import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class HealthService {
  constructor(private readonly dataSource: DataSource) {}

  async checkDatabase() {
    // lightweight, safe DB ping
    await this.dataSource.query('select 1');
    return 'up';
  }
}
