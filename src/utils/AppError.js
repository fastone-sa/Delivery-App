class AppError extends Error {
  constructor(message, code = 'UNKNOWN_ERROR', details = {}) {
    super(message);
    this.name = 'AppError';
    this.code = code;
    this.timestamp = new Date();
    this.details = details;
  }
}

export default AppError;
