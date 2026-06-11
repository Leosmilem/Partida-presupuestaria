import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET - Obtener constructor por ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const constructor = await db['constructor'].findUnique({
      where: { id },
    });

    if (!constructor) {
      return NextResponse.json(
        { success: false, error: 'Constructor no encontrado' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        id: constructor.id,
        nombreEmpresa: constructor.nombreEmpresa,
        nacionalidad: constructor.nacionalidad,
        organismoSubordinacion: constructor.organismoSubordinacion,
        domicilioLegalCalle: constructor.domicilioLegalCalle,
        municipio: constructor.municipio,
        provincia: constructor.provincia,
        codigoReeup: constructor.codigoReeup,
        codigoNit: constructor.codigoNit,
        cuentaBancariaCup: constructor.cuentaBancariaCup,
        bancoNombre: constructor.bancoNombre,
        bancoAgencia: constructor.bancoAgencia,
        bancoDireccion: constructor.bancoDireccion,
        representanteLegalNombre: constructor.representanteLegalNombre,
        representanteLegalCargo: constructor.representanteLegalCargo,
        resolucionAutorizacion: constructor.resolucionAutorizacion,
        fechaResolucion: constructor.fechaResolucion?.toISOString() || null,
        directorGeneralNombre: constructor.directorGeneralNombre,
        directorGeneralCargo: constructor.directorGeneralCargo,
        telefonoContacto: constructor.telefonoContacto,
        emailContacto: constructor.emailContacto,
        estadoActivo: constructor.estadoActivo,
        fechaCreacion: constructor.fechaCreacion.toISOString(),
        fechaActualizacion: constructor.fechaActualizacion.toISOString(),
        observaciones: constructor.observaciones,
        cantidadContratos: 0,
      },
    });
  } catch (error) {
    console.error('Error al obtener constructor:', error);
    return NextResponse.json(
      { success: false, error: 'Error al obtener constructor' },
      { status: 500 }
    );
  }
}

// PUT - Actualizar constructor
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const constructorExistente = await db['constructor'].findUnique({
      where: { id },
    });

    if (!constructorExistente) {
      return NextResponse.json(
        { success: false, error: 'Constructor no encontrado' },
        { status: 404 }
      );
    }

    if (body.codigoReeup && body.codigoReeup !== constructorExistente.codigoReeup) {
      const existenteReeup = await db['constructor'].findUnique({
        where: { codigoReeup: body.codigoReeup },
      });
      if (existenteReeup) {
        return NextResponse.json(
          { success: false, error: 'Ya existe otro constructor con ese código REEUP' },
          { status: 400 }
        );
      }
    }

    if (body.codigoNit && body.codigoNit !== constructorExistente.codigoNit) {
      const existenteNit = await db['constructor'].findUnique({
        where: { codigoNit: body.codigoNit },
      });
      if (existenteNit) {
        return NextResponse.json(
          { success: false, error: 'Ya existe otro constructor con ese código NIT' },
          { status: 400 }
        );
      }
    }

    const constructorActualizado = await db['constructor'].update({
      where: { id },
      data: {
        nombreEmpresa: body.nombreEmpresa ?? constructorExistente.nombreEmpresa,
        nacionalidad: body.nacionalidad ?? constructorExistente.nacionalidad,
        organismoSubordinacion: body.organismoSubordinacion ?? null,
        domicilioLegalCalle: body.domicilioLegalCalle ?? null,
        municipio: body.municipio ?? null,
        provincia: body.provincia ?? null,
        codigoReeup: body.codigoReeup ?? null,
        codigoNit: body.codigoNit ?? null,
        cuentaBancariaCup: body.cuentaBancariaCup ?? null,
        bancoNombre: body.bancoNombre ?? null,
        bancoAgencia: body.bancoAgencia ?? null,
        bancoDireccion: body.bancoDireccion ?? null,
        representanteLegalNombre: body.representanteLegalNombre ?? null,
        representanteLegalCargo: body.representanteLegalCargo ?? null,
        resolucionAutorizacion: body.resolucionAutorizacion ?? null,
        fechaResolucion: body.fechaResolucion ? new Date(body.fechaResolucion) : null,
        directorGeneralNombre: body.directorGeneralNombre ?? null,
        directorGeneralCargo: body.directorGeneralCargo ?? null,
        telefonoContacto: body.telefonoContacto ?? null,
        emailContacto: body.emailContacto ?? null,
        estadoActivo: body.estadoActivo ?? constructorExistente.estadoActivo,
        observaciones: body.observaciones ?? null,
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        id: constructorActualizado.id,
        nombreEmpresa: constructorActualizado.nombreEmpresa,
        nacionalidad: constructorActualizado.nacionalidad,
        organismoSubordinacion: constructorActualizado.organismoSubordinacion,
        domicilioLegalCalle: constructorActualizado.domicilioLegalCalle,
        municipio: constructorActualizado.municipio,
        provincia: constructorActualizado.provincia,
        codigoReeup: constructorActualizado.codigoReeup,
        codigoNit: constructorActualizado.codigoNit,
        cuentaBancariaCup: constructorActualizado.cuentaBancariaCup,
        bancoNombre: constructorActualizado.bancoNombre,
        bancoAgencia: constructorActualizado.bancoAgencia,
        bancoDireccion: constructorActualizado.bancoDireccion,
        representanteLegalNombre: constructorActualizado.representanteLegalNombre,
        representanteLegalCargo: constructorActualizado.representanteLegalCargo,
        resolucionAutorizacion: constructorActualizado.resolucionAutorizacion,
        fechaResolucion: constructorActualizado.fechaResolucion?.toISOString() || null,
        directorGeneralNombre: constructorActualizado.directorGeneralNombre,
        directorGeneralCargo: constructorActualizado.directorGeneralCargo,
        telefonoContacto: constructorActualizado.telefonoContacto,
        emailContacto: constructorActualizado.emailContacto,
        estadoActivo: constructorActualizado.estadoActivo,
        fechaCreacion: constructorActualizado.fechaCreacion.toISOString(),
        fechaActualizacion: constructorActualizado.fechaActualizacion.toISOString(),
        observaciones: constructorActualizado.observaciones,
      },
    });
  } catch (error) {
    console.error('Error al actualizar constructor:', error);
    return NextResponse.json(
      { success: false, error: 'Error al actualizar constructor' },
      { status: 500 }
    );
  }
}

// DELETE - Eliminar constructor (soft delete)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const constructorExistente = await db['constructor'].findUnique({
      where: { id },
    });

    if (!constructorExistente) {
      return NextResponse.json(
        { success: false, error: 'Constructor no encontrado' },
        { status: 404 }
      );
    }

    await db['constructor'].update({
      where: { id },
      data: {
        estadoActivo: false,
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Constructor eliminado correctamente',
    });
  } catch (error) {
    console.error('Error al eliminar constructor:', error);
    return NextResponse.json(
      { success: false, error: 'Error al eliminar constructor' },
      { status: 500 }
    );
  }
}
