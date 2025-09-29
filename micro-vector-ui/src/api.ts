export interface Documento {
  id: number;
  titulo: string;
  embedding: number[];
}
 
// GET /api/documentos
export async function getDocumentos(): Promise<Documento[]> {
  const res = await fetch('/api/documentos');
  if (!res.ok) throw new Error('Error cargando documentos');
  return res.json();
}
 
// POST /api/documentos
export async function createDocumento(titulo: string) {
  const response = await fetch("http://localhost:8081/api/documentos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      titulo: titulo,
      embedding: [0.1, 0.2, 0.3]  // un vector de ejemplo
    }),
  });
  if (!response.ok) {
    throw new Error("Error creando documento");
  }
  return response.json();
}