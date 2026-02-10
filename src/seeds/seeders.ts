import { DataSource } from 'typeorm';
import { Users } from '../users/users.entity';
import * as bcrypt from 'bcrypt';

const dataSource = new DataSource({
  type: 'postgres',
  host: process.env.DATABASE_HOST,
  port: 5432,
  username: process.env.DATABASE_USERNAME,   
  password: process.env.DATABASE_PASSWORD,       
  database: process.env.DATABASE_NAME,       
  entities: [Users],
  synchronize: false,
});

async function run() {
  await dataSource.initialize();

  const repo = dataSource.getRepository(Users);

  const admins = [
    {
      nombre: 'Rusbell Stiven Admin',
      email: 'adminRStiv@gmail.com',
      password: await bcrypt.hash('0123Admin', 10),
      rol: 'ADMIN',
    },
    {
      nombre: 'Steven',
      email: 'adminStiv@gmail.com',
      password: await bcrypt.hash('9876Admin', 10),
      rol: 'ADMIN',
    },
  ];

  for (const admin of admins) {
    // ✅ Condicional: si ya existe, no lo vuelve a crear
    const existe = await repo.findOne({ where: { email: admin.email } });
    if (!existe) {
      await repo.save(repo.create(admin));
      console.log(`✅ Admin creado: ${admin.email}`);
    } else {
      console.log(`⚠️ Admin ya existe: ${admin.email}, no se crea de nuevo`);
    }
  }

  await dataSource.destroy();
}

run();
