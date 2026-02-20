function ProfileForm({ perfil, setPerfil }) {

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPerfil({
      ...perfil,
      [name]: value
    });
  };

  const handleRedes = (index) => {
    const nuevasRedes = perfil.redes.map((red, i) =>
      i === index ? { ...red, activo: !red.activo } : red
    );

    setPerfil({
      ...perfil,
      redes: nuevasRedes
    });
  };

  return (
    <div className="card">
      <h2>Editar Perfil</h2>

      <input name="nombre" value={perfil.nombre} onChange={handleChange} placeholder="Nombre" />
      <input name="rol" value={perfil.rol} onChange={handleChange} placeholder="Rol" />
      <textarea name="descripcion" value={perfil.descripcion} onChange={handleChange} />
      <input name="imagen" value={perfil.imagen} onChange={handleChange} placeholder="URL Imagen" />

      <label>Color Primario</label>
      <input type="color" name="colorPrimario" value={perfil.colorPrimario} onChange={handleChange} />

      <label>Color Secundario</label>
      <input type="color" name="colorSecundario" value={perfil.colorSecundario} onChange={handleChange} />

      <h3>Redes</h3>
      {perfil.redes.map((red, index) => (
        <label key={index}>
          <input
            type="checkbox"
            checked={red.activo}
            onChange={() => handleRedes(index)}
          />
          {red.nombre}
        </label>
      ))}
    </div>
  );
}

export default ProfileForm;