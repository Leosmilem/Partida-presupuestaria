import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET - Listar constructores con filtros
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const busqueda = searchParams.get('busqueda') || '';
    const municipio = searchParams.get('municipio') || '';
    const provincia = searchParams.get('provincia') || '';
    const fechaDesde = searchParams.get('fechaDesde') || '';
    const fechaHasta = searchParams.get('fechaHasta') || '';

    const where: any = {
      estadoActivo: true,
    };

    // Filtro por búsqueda (nombre de empresa) - SQLite no soporta mode: insensitive
    if (busqueda) {
      where.nombreEmpresa = {
        contains: busqueda,
      };
    }

    // Filtro por municipio
    if (municipio) {
      where.municipio = {
        contains: municipio,
      };
    }

    // Filtro por provincia
    if (provincia) {
      where.provincia = {
        contains: provincia,
      };
    }

    // Filtro por fecha de creación
    if (fechaDesde || fechaHasta) {
      where.fechaCreacion = {};
      if (fechaDesde) {
        where.fechaCreacion.gte = new Date(fechaDesde);
      }
      if (fechaHasta) {
        where.fechaCreacion.lte = new Date(fechaHasta);
      }
    }

    // Usar bracket notation para acceder a 'constructor' que es palabra reservada
    const constructores = await db['constructor'].findMany({
      where,
      orderBy: {
        fechaCreacion: 'desc',
      },
    });

    // Transformar los datos para el frontend
    const constructoresFormateados = constructores.map((c) => ({
      id: c.id,
      nombreEmpresa: c.nombreEmpresa,
      nacionalidad: c.nacionalidad,
      organismoSubordinacion: c.organismoSubordinacion,
      domicilioLegalCalle: c.domicilioLegalCalle,
      municipio: c.municipio,
      provincia: c.provincia,
      codigoReeup: c.codigoReeup,
      codigoNit: c.codigoNit,
      cuentaBancariaCup: c.cuentaBancariaCup,
      bancoNombre: c.bancoNombre,
      bancoAgencia: c.bancoAgencia,
      bancoDireccion: c.bancoDireccion,
      representanteLegalNombre: c.representanteLegalNombre,
      representanteLegalCargo: c.representanteLegalCargo,
      resolucionAutorizacion: c.resolucionAutorizacion,
      fechaResolucion: c.fechaResolucion?.toISOString() || null,
      directorGeneralNombre: c.directorGeneralNombre,
      directorGeneralCargo: c.directorGeneralCargo,
      telefonoContacto: c.telefonoContacto,
      emailContacto: c.emailContacto,
      estadoActivo: c.estadoActivo,
      fechaCreacion: c.fechaCreacion.toISOString(),
      fechaActualizacion: c.fechaActualizacion.toISOString(),
      observaciones: c.observaciones,
      cantidadContratos: 0,
    }));

    return NextResponse.json({
      success: true,
      data: constructoresFormateados,
    });
  } catch (error) {
    console.error('Error al obtener constructores:', error);
    return NextResponse.json(
      { success: false, error: 'Error al obtener constructores' },
      { status: 500 }
    );
  }
}

// POST - Crear nuevo constructor
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validar campos requeridos
    if (!body.nombreEmpresa || !body.nacionalidad) {
      return NextResponse.json(
        { success: false, error: 'Nombre de empresa y nacionalidad son requeridos' },
        { status: 400 }
      );
    }

    // Verificar si ya existe un constructor con el mismo código REEUP o NIT
    if (body.codigoReeup) {
      const existenteReeup = await db['constructor'].findUnique({
        where: { codigoReeup: body.codigoReeup },
      });
      if (existenteReeup) {
        return NextResponse.json(
          { success: false, error: 'Ya existe un constructor con ese código REEUP' },
          { status: 400 }
        );
      }
    }

    if (body.codigoNit) {
      const existenteNit = await db['constructor'].findUnique({
        where: { codigoNit: body.codigoNit },
      });
      if (existenteNit) {
        return NextResponse.json(
          { success: false, error: 'Ya existe un constructor con ese código NIT' },
          { status: 400 }
        );
      }
    }

    const nuevoConstructor = await db['constructor'].create({
      data: {
        nombreEmpresa: body.nombreEmpresa,
        nacionalidad: body.nacionalidad,
        organismoSubordinacion: body.organismoSubordinacion || null,
        domicilioLegalCalle: body.domicilioLegalCalle || null,
        municipio: body.municipio || null,
        provincia: body.provincia || null,
        codigoReeup: body.codigoReeup || null,
        codigoNit: body.codigoNit || null,
        cuentaBancariaCup: body.cuentaBancariaCup || null,
        bancoNombre: body.bancoNombre || null,
        bancoAgencia: body.bancoAgencia || null,
        bancoDireccion: body.bancoDireccion || null,
        representanteLegalNombre: body.representanteLegalNombre || null,
        representanteLegalCargo: body.representanteLegalCargo || null,
        resolucionAutorizacion: body.resolucionAutorizacion || null,
        fechaResolucion: body.fechaResolucion ? new Date(body.fechaResolucion) : null,
        directorGeneralNombre: body.directorGeneralNombre || null,
        directorGeneralCargo: body.directorGeneralCargo || null,
        telefonoContacto: body.telefonoContacto || null,
        emailContacto: body.emailContacto || null,
        estadoActivo: body.estadoActivo ?? true,
        observaciones: body.observaciones || null,
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        id: nuevoConstructor.id,
        nombreEmpresa: nuevoConstructor.nombreEmpresa,
        nacionalidad: nuevoConstructor.nacionalidad,
        organismoSubordinacion: nuevoConstructor.organismoSubordinacion,
        domicilioLegalCalle: nuevoConstructor.domicilioLegalCalle,
        municipio: nuevoConstructor.municipio,
        provincia: nuevoConstructor.provincia,
        codigoReeup: nuevoConstructor.codigoReeup,
        codigoNit: nuevoConstructor.codigoNit,
        cuentaBancariaCup: nuevoConstructor.cuentaBancariaCup,
        bancoNombre: nuevoConstructor.bancoNombre,
        bancoAgencia: nuevoConstructor.bancoAgencia,
        bancoDireccion: nuevoConstructor.bancoDireccion,
        representanteLegalNombre: nuevoConstructor.representanteLegalNombre,
        representanteLegalCargo: nuevoConstructor.representanteLegalCargo,
        resolucionAutorizacion: nuevoConstructor.resolucionAutorizacion,
        fechaResolucion: nuevoConstructor.fechaResolucion?.toISOString() || null,
        directorGeneralNombre: nuevoConstructor.directorGeneralNombre,
        directorGeneralCargo: nuevoConstructor.directorGeneralCargo,
        telefonoContacto: nuevoConstructor.telefonoContacto,
        emailContacto: nuevoConstructor.emailContacto,
        estadoActivo: nuevoConstructor.estadoActivo,
        fechaCreacion: nuevoConstructor.fechaCreacion.toISOString(),
        fechaActualizacion: nuevoConstructor.fechaActualizacion.toISOString(),
        observaciones: nuevoConstructor.observaciones,
      },
    });
  } catch (error) {
    console.error('Error al crear constructor:', error);
    return NextResponse.json(
      { success: false, error: 'Error al crear constructor' },
      { status: 500 }
    );
  }
}
