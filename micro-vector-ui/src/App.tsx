import { useEffect, useState } from "react";
import { getDocumentos, createDocumento, type Documento } from "./api";

function App() {
  const [documentos, setDocumentos] = useState<Documento[]>([]);
  const [titulo, setTitulo] = useState("");

  useEffect(() => {
    getDocumentos()
      .then(setDocumentos)
      .catch((e) => console.error("❌ Error al cargar:", e));
  }, []);

  const handleAdd = async () => {
    if (!titulo.trim()) return;
    try {
      const nuevo = { titulo, embedding: [0.1, 0.2, 0.3] }; // embedding dummy
      const creado = await createDocumento(nuevo);
      setDocumentos((prev) => [...prev, creado]);
      setTitulo("");
    } catch (err) {
      console.error("Error guardando:", err);
    }
  };

  return (
    <div style={{ padding: "2rem", maxWidth: 640 }}>
      <h1>📄 Lista de Documentos</h1>

      <ul>
        {documentos.map((d) => (
          <li key={d.id}>
            {d.id} - {d.titulo}
          </li>
        ))}
      </ul>

      <h2>➕ Agregar Documento</h2>
      <div style={{ display: "flex", gap: 8 }}>
        <input
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Título"
          style={{ flex: 1 }}
        />
        <button onClick={handleAdd}>Guardar</button>
      </div>
    </div>
  );
}

export default App;