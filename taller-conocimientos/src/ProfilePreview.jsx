function ProfilePreview({ perfil }) {
  return (
    <div
      className="card preview"
      style={{ background: perfil.colorSecundario }}
    >
      <img src={perfil.imagen} alt="perfil" className="avatar" />

      <h2 style={{ color: perfil.colorPrimario }}>
        {perfil.nombre}
      </h2>

      <h4>{perfil.rol}</h4>
      <p>{perfil.descripcion}</p>

      <div className="redes">
        {perfil.redes
          .filter(red => red.activo)
          .map((red, index) => (
            <button
              key={index}
              style={{ background: perfil.colorPrimario }}
            >
              {red.nombre}
            </button>
          ))}
      </div>
    </div>
  );
}

export default ProfilePreview;