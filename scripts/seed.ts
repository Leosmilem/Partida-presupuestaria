import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Datos de constructores
const constructoresData = [
  {
    nombreEmpresa: "Empresa Constructora S.A.",
    nacionalidad: "cubana",
    organismoSubordinacion: "Grupo Empresarial Construccional",
    domicilioLegalCalle: "Avenida 56, Calle 34",
    municipio: "Havana",
    provincia: "La Habana",
    codigoReeup: "123-0-12345",
    cuentaBancariaCup: "0876543210987654",
    bancoNombre: "Banco Popular de Ahorro",
    bancoAgencia: "256",
    representanteLegalNombre: "Juan Pérez",
    representanteLegalCargo: "Director Ejecutivo",
    resolucionAutorizacion: "100",
    fechaResolucion: new Date("2023-04-15"),
    directorGeneralNombre: "Maria Rodríguez",
    directorGeneralCargo: "Gerente General",
    telefonoContacto: "+1234567890",
    emailContacto: "juan.perez@example.com",
  },
  {
    nombreEmpresa: "Empresa Ingeniería S.A.",
    nacionalidad: "mexicana",
    organismoSubordinacion: "Grupo Empresarial Innovador",
    domicilioLegalCalle: "Calle 12, Avenida 34",
    municipio: "Ciudad de México",
    provincia: "Mexico D.F.",
    codigoReeup: "567-0-65432",
    cuentaBancariaCup: "0987654321098765",
    bancoNombre: "Bandec",
    bancoAgencia: "365",
    representanteLegalNombre: "Carlos López",
    representanteLegalCargo: "Director General",
    resolucionAutorizacion: "200",
    fechaResolucion: new Date("2023-04-16"),
    directorGeneralNombre: "Ana Martinez",
    directorGeneralCargo: "Gerente de Proyectos",
    telefonoContacto: "+2345678901",
    emailContacto: "carlos.lopez@example.com",
  },
  {
    nombreEmpresa: "Empresa Innovadora S.A.",
    nacionalidad: "puerto rican",
    organismoSubordinacion: "Grupo Empresarial de Tecnología",
    domicilioLegalCalle: "Avenida 90, Calle 78",
    municipio: "San Juan",
    provincia: "Puerto Rico",
    codigoReeup: "456-0-45678",
    cuentaBancariaCup: "1398765432109876",
    bancoNombre: "Banco Metropolitano",
    bancoAgencia: "789",
    representanteLegalNombre: "Rafael López",
    representanteLegalCargo: "Director de Proyectos",
    resolucionAutorizacion: "103",
    fechaResolucion: new Date("2023-04-19"),
    directorGeneralNombre: "María Rodríguez",
    directorGeneralCargo: "Gerente General",
    telefonoContacto: "+5678901234",
    emailContacto: "rafael.lopez@example.com",
  },
  {
    nombreEmpresa: "Empresa Estrategia S.A.",
    nacionalidad: "nicaragüense",
    organismoSubordinacion: "Grupo Empresarial de Negocios",
    domicilioLegalCalle: "Calle 56, Avenida 45",
    municipio: "Managua",
    provincia: "Boaco",
    codigoReeup: "567-0-56789",
    cuentaBancariaCup: "1498765432109876",
    bancoNombre: "Banco Popular de Ahorro",
    bancoAgencia: "890",
    representanteLegalNombre: "Juan Rodríguez",
    representanteLegalCargo: "Director de Operaciones",
    resolucionAutorizacion: "104",
    fechaResolucion: new Date("2023-04-20"),
    directorGeneralNombre: "Luisa Martinez",
    directorGeneralCargo: "Gerente Financiero",
    telefonoContacto: "+6789012345",
    emailContacto: "juan.rodriguez@example.com",
  },
];

// Datos de clientes
const clientesData = [
  {
    nombreEmpresa: "Empresa Capital S.A.",
    nacionalidad: "venezolana",
    organismoSubordinacion: "Grupo Empresarial Financiero",
    domicilioLegalCalle: "Avenida 78, Calle 56",
    municipio: "Caracas",
    provincia: "Distrito Capital",
    codigoReeup: "234-0-23456",
    cuentaBancariaCup: "1098765432109876",
    bancoNombre: "Banco Popular de Ahorro",
    bancoAgencia: "567",
    representanteLegalNombre: "Pedro Rodríguez",
    representanteLegalCargo: "Presidente Ejecutivo",
    resolucionAutorizacion: "101",
    fechaResolucion: new Date("2023-04-17"),
    directorGeneralNombre: "Luisa Martinez",
    directorGeneralCargo: "Gerente de Inversiónes",
    telefonoContacto: "+3456789012",
    emailContacto: "pedro.rodriguez@example.com",
  },
  {
    nombreEmpresa: "Empresa Estrategia S.A.",
    nacionalidad: "colombiana",
    organismoSubordinacion: "Grupo Empresarial de Negocios",
    domicilioLegalCalle: "Calle 45, Avenida 67",
    municipio: "Bogotá",
    provincia: "Santander",
    codigoReeup: "345-0-34567",
    cuentaBancariaCup: "1298765432109876",
    bancoNombre: "Bandec",
    bancoAgencia: "678",
    representanteLegalNombre: "Julio Pérez",
    representanteLegalCargo: "Director de Operaciones",
    resolucionAutorizacion: "102",
    fechaResolucion: new Date("2023-04-18"),
    directorGeneralNombre: "Sofía Rodríguez",
    directorGeneralCargo: "Gerente Financiero",
    telefonoContacto: "+4567890123",
    emailContacto: "julio.perez@example.com",
  },
];

async function main() {
  console.log('🗑️  Eliminando datos existentes...');

  // Eliminar todos los registros existentes
  await prisma.constructor.deleteMany({});
  await prisma.contratista.deleteMany({});

  console.log('✅ Datos existentes eliminados');

  console.log('📝 Insertando constructores...');
  for (const constructor of constructoresData) {
    await prisma.constructor.create({
      data: constructor,
    });
  }
  console.log(`✅ ${constructoresData.length} constructores insertados`);

  console.log('📝 Insertando clientes...');
  for (const cliente of clientesData) {
    await prisma.contratista.create({
      data: cliente,
    });
  }
  console.log(`✅ ${clientesData.length} clientes insertados`);

  console.log('\n🎉 Base de datos poblada correctamente!');
}

main()
  .catch((e) => {
    console.error('❌ Error al poblar la base de datos:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
