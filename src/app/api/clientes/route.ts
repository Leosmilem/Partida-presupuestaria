import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET - Listar clientes con filtros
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

    // Filtro por búsqueda (nombre de empresa)
    if (busqueda) {
      where.nombreEmpresa = {
        contains: busqueda,
        mode: 'insensitive',
      };
    }

    // Filtro por municipio
    if (municipio) {
      where.municipio = {
        contains: municipio,
        mode: 'insensitive',
      };
    }

    // Filtro por provincia
    if (provincia) {
      where.provincia = {
        contains: provincia,
        mode: 'insensitive',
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

    const clientes = await db.contratista.findMany({
      where,
      orderBy: {
        fechaCreacion: 'desc',
      },
    });

    // Transformar los datos para el frontend
    const clientesFormateados = clientes.map((cliente) => ({
      id: cliente.id,
      nombreEmpresa: cliente.nombreEmpresa,
      nacionalidad: cliente.nacionalidad,
      organismoSubordinacion: cliente.organismoSubordinacion,
      domicilioLegalCalle: cliente.domicilioLegalCalle,
      municipio: cliente.municipio,
      provincia: cliente.provincia,
      codigoReeup: cliente.codigoReeup,
      codigoNit: cliente.codigoNit,
      cuentaBancariaCup: cliente.cuentaBancariaCup,
      bancoNombre: cliente.bancoNombre,
      bancoAgencia: cliente.bancoAgencia,
      bancoDireccion: cliente.bancoDireccion,
      representanteLegalNombre: cliente.representanteLegalNombre,
      representanteLegalCargo: cliente.representanteLegalCargo,
      resolucionAutorizacion: cliente.resolucionAutorizacion,
      fechaResolucion: cliente.fechaResolucion?.toISOString() || null,
      directorGeneralNombre: cliente.directorGeneralNombre,
      directorGeneralCargo: cliente.directorGeneralCargo,
      telefonoContacto: cliente.telefonoContacto,
      emailContacto: cliente.emailContacto,
      estadoActivo: cliente.estadoActivo,
      fechaCreacion: cliente.fechaCreacion.toISOString(),
      fechaActualizacion: cliente.fechaActualizacion.toISOString(),
      observaciones: cliente.observaciones,
      cantidadContratos: 0, // Placeholder - se actualizará cuando exista la tabla de contratos
    }));

    return NextResponse.json({
      success: true,
      data: clientesFormateados,
    });
  } catch (error) {
    console.error('Error al obtener clientes:', error);
    return NextResponse.json(
      { success: false, error: 'Error al obtener clientes' },
      { status: 500 }
    );
  }
}

// POST - Crear nuevo cliente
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

    // Verificar si ya existe un cliente con el mismo código REEUP o NIT
    if (body.codigoReeup) {
      const existenteReeup = await db.contratista.findUnique({
        where: { codigoReeup: body.codigoReeup },
      });
      if (existenteReeup) {
        return NextResponse.json(
          { success: false, error: 'Ya existe un cliente con ese código REEUP' },
          { status: 400 }
        );
      }
    }

    if (body.codigoNit) {
      const existenteNit = await db.contratista.findUnique({
        where: { codigoNit: body.codigoNit },
      });
      if (existenteNit) {
        return NextResponse.json(
          { success: false, error: 'Ya existe un cliente con ese código NIT' },
          { status: 400 }
        );
      }
    }

    const nuevoCliente = await db.contratista.create({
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
        id: nuevoCliente.id,
        nombreEmpresa: nuevoCliente.nombreEmpresa,
        nacionalidad: nuevoCliente.nacionalidad,
        organismoSubordinacion: nuevoCliente.organismoSubordinacion,
        domicilioLegalCalle: nuevoCliente.domicilioLegalCalle,
        municipio: nuevoCliente.municipio,
        provincia: nuevoCliente.provincia,
        codigoReeup: nuevoCliente.codigoReeup,
        codigoNit: nuevoCliente.codigoNit,
        cuentaBancariaCup: nuevoCliente.cuentaBancariaCup,
        bancoNombre: nuevoCliente.bancoNombre,
        bancoAgencia: nuevoCliente.bancoAgencia,
        bancoDireccion: nuevoCliente.bancoDireccion,
        representanteLegalNombre: nuevoCliente.representanteLegalNombre,
        representanteLegalCargo: nuevoCliente.representanteLegalCargo,
        resolucionAutorizacion: nuevoCliente.resolucionAutorizacion,
        fechaResolucion: nuevoCliente.fechaResolucion?.toISOString() || null,
        directorGeneralNombre: nuevoCliente.directorGeneralNombre,
        directorGeneralCargo: nuevoCliente.directorGeneralCargo,
        telefonoContacto: nuevoCliente.telefonoContacto,
        emailContacto: nuevoCliente.emailContacto,
        estadoActivo: nuevoCliente.estadoActivo,
        fechaCreacion: nuevoCliente.fechaCreacion.toISOString(),
        fechaActualizacion: nuevoCliente.fechaActualizacion.toISOString(),
        observaciones: nuevoCliente.observaciones,
      },
    });
  } catch (error) {
    console.error('Error al crear cliente:', error);
    return NextResponse.json(
      { success: false, error: 'Error al crear cliente' },
      { status: 500 }
    );
  }
}
