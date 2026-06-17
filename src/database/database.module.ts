import { DynamicModule } from '@nestjs/common';
import { DataSourceOptions } from 'typeorm';
import { DataSource } from 'typeorm';

export class DatabaseModule {
  static register(options: DataSourceOptions): DynamicModule {
    return {
      module: DatabaseModule,
      providers: [
        {
          provide: 'CONNECTION',
          useValue: new DataSource(options).initialize(),
        },
      ],
    };
  }
}
