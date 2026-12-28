// Los dos últimos dígitos de la cédula o el NIT, tal como se escriben: "00" a "99".
export function esDigitos(texto: string): boolean {
  return /^[0-9]{2}$/.test(texto);
}

// Deja los dos últimos dígitos. Si pegan la cédula o el NIT completo, descarta el dígito
// de verificación (lo que va después del guion) y se queda con el final, no con el inicio.
export function limpiarDigitos(texto: string): string {
  return texto.replace(/(\d)\s*-\s*\d?\s*$/, "$1").replace(/[^0-9]/g, "").slice(-2);
}
