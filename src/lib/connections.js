export const parseConnections = (value) =>
  String(value ?? '').split(',').filter(Boolean)
