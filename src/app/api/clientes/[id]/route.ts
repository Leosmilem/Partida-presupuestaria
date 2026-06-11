import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET - Obtener cliente por ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const cliente = await db.contratista.findUnique({
      where: { id },
    });

    if (!cliente) {
      return NextResponse.json(
        { success: false, error: 'Cliente no encontrado' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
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
        cantidadContratos: 0, // Placeholder
      },
    });
  } catch (error) {
    console.error('Error al obtener cliente:', error);
    return NextResponse.json(
      { success: false, error: 'Error al obtener cliente' },
      { status: 500 }
    );
  }
}

// PUT - Actualizar cliente
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    // Verificar que el cliente existe
    const clienteExistente = await db.contratista.findUnique({
      where: { id },
    });

    if (!clienteExistente) {
      return NextResponse.json(
        { success: false, error: 'Cliente no encontrado' },
        { status: 404 }
      );
    }

    // Verificar si ya existe otro cliente con el mismo código REEUP o NIT
    if (body.codigoReeup && body.codigoReeup !== clienteExistente.codigoReeup) {
      const existenteReeup = await db.contratista.findUnique({
        where: { codigoReeup: body.codigoReeup },
      });
      if (existenteReeup) {
        return NextResponse.json(
          { success: false, error: 'Ya existe otro cliente con ese código REEUP' },
          { status: 400 }
        );
      }
    }

    if (body.codigoNit && body.codigoNit !== clienteExistente.codigoNit) {
      const existenteNit = await db.contratista.findUnique({
        where: { codigoNit: body.codigoNit },
      });
      if (existenteNit) {
        return NextResponse.json(
          { success: false, error: 'Ya existe otro cliente con ese código NIT' },
          { status: 400 }
        );
      }
    }

    const clienteActualizado = await db.contratista.update({
      where: { id },
      data: {
        nombreEmpresa: body.nombreEmpresa ?? clienteExistente.nombreEmpresa,
        nacionalidad: body.nacionalidad ?? clienteExistente.nacionalidad,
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
        estadoActivo: body.estadoActivo ?? clienteExistente.estadoActivo,
        observaciones: body.observaciones ?? null,
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        id: clienteActualizado.id,
        nombreEmpresa: clienteActualizado.nombreEmpresa,
        nacionalidad: clienteActualizado.nacionalidad,
        organismoSubordinacion: clienteActualizado.organismoSubordinacion,
        domicilioLegalCalle: clienteActualizado.domicilioLegalCalle,
        municipio: clienteActualizado.municipio,
        provincia: clienteActualizado.provincia,
        codigoReeup: clienteActualizado.codigoReeup,
        codigoNit: clienteActualizado.codigoNit,
        cuentaBancariaCup: clienteActualizado.cuentaBancariaCup,
        bancoNombre: clienteActualizado.bancoNombre,
        bancoAgencia: clienteActualizado.bancoAgencia,
        bancoDireccion: clienteActualizado.bancoDireccion,
        representanteLegalNombre: clienteActualizado.representanteLegalNombre,
        representanteLegalCargo: clienteActualizado.representanteLegalCargo,
        resolucionAutorizacion: clienteActualizado.resolucionAutorizacion,
        fechaResolucion: clienteActualizado.fechaResolucion?.toISOString() || null,
        directorGeneralNombre: clienteActualizado.directorGeneralNombre,
        directorGeneralCargo: clienteActualizado.directorGeneralCargo,
        telefonoContacto: clienteActualizado.telefonoContacto,
        emailContacto: clienteActualizado.emailContacto,
        estadoActivo: clienteActualizado.estadoActivo,
        fechaCreacion: clienteActualizado.fechaCreacion.toISOString(),
        fechaActualizacion: clienteActualizado.fechaActualizacion.toISOString(),
        observaciones: clienteActualizado.observaciones,
      },
    });
  } catch (error) {
    console.error('Error al actualizar cliente:', error);
    return NextResponse.json(
      { success: false, error: 'Error al actualizar cliente' },
      { status: 500 }
    );
  }
}

// DELETE - Eliminar cliente (soft delete)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const clienteExistente = await db.contratista.findUnique({
      where: { id },
    });

    if (!clienteExistente) {
      return NextResponse.json(
        { success: false, error: 'Cliente no encontrado' },
        { status: 404 }
      );
    }

    // Soft delete - marcar como inactivo
    await db.contratista.update({
      where: { id },
      data: {
        estadoActivo: false,
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Cliente eliminado correctamente',
    });
  } catch (error) {
    console.error('Error al eliminar cliente:', error);
    return NextResponse.json(
      { success: false, error: 'Error al eliminar cliente' },
      { status: 500 }
    );
  }
}
