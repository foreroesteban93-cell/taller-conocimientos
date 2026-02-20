import { useState, useEffect } from "react";
import ProfileForm from "./ProfileForm";
import ProfilePreview from "./ProfilePreview";
import "./App.css";

function App() {

  const [perfil, setPerfil] = useState(() => {
    const guardado = localStorage.getItem("perfil");
    return guardado
      ? JSON.parse(guardado)
      : {
          nombre: "Tu Nombre",
          rol: "Desarrollador Web",
          descripcion: "Descripción corta aquí",
          imagen: "https://i.pravatar.cc/150",
          colorPrimario: "#6c63ff",
          colorSecundario: "#f4f4f4",
          redes: [
            { nombre: "Instagram", activo: true },
            { nombre: "LinkedIn", activo: true },
            { nombre: "GitHub", activo: false }
          ]
        };
  });

  useEffect(() => {
    localStorage.setItem("perfil", JSON.stringify(perfil));
  }, [perfil]);

  return (
    <div className="container">
      <ProfileForm perfil={perfil} setPerfil={setPerfil} />
      <ProfilePreview perfil={perfil} />
    </div>
  );
}

export default App;