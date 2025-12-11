import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DataSource } from 'typeorm';

async function bootstrap() {
    const app = await NestFactory.createApplicationContext(AppModule);
    const dataSource = app.get(DataSource);

    console.log('Dropping database schema...');
    await dataSource.dropDatabase();
    console.log('Schema dropped.');

    console.log('Synchronizing database schema...');
    await dataSource.synchronize();
    console.log('Schema synchronized.');

    await app.close();
    process.exit(0);
}
bootstrap();
