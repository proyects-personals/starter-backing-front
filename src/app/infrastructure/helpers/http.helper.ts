import { environment } from '@environments/environment';
import type { ApiErrorModel } from '@domain';

/**
 * @description Mensaje uniforme cuando la API no responde por servidor caido, URL invalida o fallo de red.
 * @author Steveen Cues
 * @version 1.3.0
 */
const MENSAJE_SIN_CONEXION = 'No hay conexion con el servidor. Recarga mas tarde.';

/**
 * @description Construye la URL absoluta de la API uniendo los segmentos de ruta con barras y agregando los query params al final.
 * @author Steveen Cues
 * @version 1.2.0
 */
export function buildHttpUrl(...segmentos: (string | Record<string, string>)[]): string {
  const rutas: string[] = [];
  let query = '';
  for (const segmento of segmentos) {
    if (typeof segmento === 'string') {
      rutas.push(segmento.replace(/^\/+|\/+$/g, ''));
    } else {
      const params = new URLSearchParams(segmento).toString();
      if (params) {
        query = `?${params}`;
      }
    }
  }
  return `${environment.apiUrl}/${rutas.filter((ruta) => ruta !== '').join('/')}${query}`;
}

/**
 * @description Construye los query params de paginacion con la convencion de Spring Data.
 * @author Steveen Cues
 * @version 1.1.0
 */
export function buildPageParams(
  page: number,
  size: number,
  extra?: Record<string, string | boolean>,
): Record<string, string> {
  const params: Record<string, string> = { page: String(page), size: String(size) };
  if (extra) {
    for (const [clave, valor] of Object.entries(extra)) {
      params[clave] = String(valor);
    }
  }
  return params;
}

/**
 * @description Extrae el mensaje de negocio del cuerpo de error uniforme de la API.
 * @author Steveen Cues
 * @version 1.1.0
 */
export function extraerMensajeError(cuerpo: ApiErrorModel | null): string {
  return cuerpo?.message ?? 'Error inesperado en la API bancaria';
}

/**
 * @description Type guard que verifica si un valor desconocido es un cuerpo de error de la API.
 * @author Steveen Cues
 * @version 1.1.0
 */
function esCuerpoError(valor: unknown): valor is ApiErrorModel {
  return typeof valor === 'object' && valor !== null;
}

/**
 * @description Type guard generico que verifica si un valor desconocido esta definido y lo estrecha al tipo esperado.
 * @author Steveen Cues
 * @version 1.1.0
 */
function esDefinido<T>(valor: unknown): valor is T {
  return valor !== undefined && valor !== null;
}

/**
 * @description Lee el cuerpo de una respuesta de error y lo estrecha al modelo uniforme, o devuelve null si no es un objeto JSON.
 * @author Steveen Cues
 * @version 1.3.0
 */
async function leerCuerpoError(respuesta: Response): Promise<ApiErrorModel | null> {
  try {
    const crudo: unknown = await respuesta.json();
    return esCuerpoError(crudo) ? crudo : null;
  } catch {
    return null;
  }
}

/**
 * @description Ejecuta una peticion HTTP, valida que la respuesta sea exitosa y la devuelve; en error lanza un Error con el mensaje de negocio de la API o uno uniforme si no hay conexion.
 * @author Steveen Cues
 * @version 1.3.0
 */
async function ejecutarRespuesta(url: string, init: RequestInit): Promise<Response> {
  let respuesta: Response;
  try {
    respuesta = await fetch(url, {
      ...init,
      headers: { 'Content-Type': 'application/json', ...(init.headers ?? {}) },
    });
  } catch {
    throw new Error(MENSAJE_SIN_CONEXION);
  }
  if (!respuesta.ok) {
    throw new Error(extraerMensajeError(await leerCuerpoError(respuesta)));
  }
  return respuesta;
}

/**
 * @description Ejecuta una peticion HTTP y parsea su cuerpo JSON tipado; lanza un Error si la respuesta no trae datos.
 * @author Steveen Cues
 * @version 1.3.0
 */
async function ejecutarConCuerpo<T>(url: string, init: RequestInit): Promise<T> {
  const respuesta = await ejecutarRespuesta(url, init);
  let datos: unknown;
  try {
    datos = await respuesta.json();
  } catch {
    throw new Error(MENSAJE_SIN_CONEXION);
  }
  if (!esDefinido<T>(datos)) {
    throw new Error('La respuesta de la API no contiene datos');
  }
  return datos;
}

/**
 * @description Ejecuta una peticion HTTP sin leer cuerpo, para operaciones que solo confirman con el codigo de estado.
 * @author Steveen Cues
 * @version 1.1.0
 */
async function ejecutarSinCuerpo(url: string, init: RequestInit): Promise<void> {
  await ejecutarRespuesta(url, init);
}

/**
 * @description Peticion GET tipada.
 * @author Steveen Cues
 * @version 1.1.0
 */
export function httpGet<T>(url: string): Promise<T> {
  return ejecutarConCuerpo<T>(url, { method: 'GET' });
}

/**
 * @description Peticion POST con cuerpo JSON.
 * @author Steveen Cues
 * @version 1.1.0
 */
export function httpPost<T>(url: string, body: unknown): Promise<T> {
  return ejecutarConCuerpo<T>(url, { method: 'POST', body: JSON.stringify(body) });
}

/**
 * @description Peticion PUT con cuerpo JSON.
 * @author Steveen Cues
 * @version 1.1.0
 */
export function httpPut<T>(url: string, body: unknown): Promise<T> {
  return ejecutarConCuerpo<T>(url, { method: 'PUT', body: JSON.stringify(body) });
}

/**
 * @description Peticion PATCH con cuerpo JSON.
 * @author Steveen Cues
 * @version 1.1.0
 */
export function httpPatch<T>(url: string, body: unknown): Promise<T> {
  return ejecutarConCuerpo<T>(url, { method: 'PATCH', body: JSON.stringify(body) });
}

/**
 * @description Peticion DELETE que resuelve sin valor cuando la API confirma la operacion.
 * @author Steveen Cues
 * @version 1.1.0
 */
export function httpDelete(url: string): Promise<void> {
  return ejecutarSinCuerpo(url, { method: 'DELETE' });
}
