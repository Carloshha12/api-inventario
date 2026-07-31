export class AppError extends Error {
  constructor(mensaje, statusCode, codigo) {
    super(mensaje);
    this.statusCode = statusCode;
    this.codigo = codigo;
  }
}
