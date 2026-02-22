const propiedades_venta = [
  {
    nombre: "Casa Moderna",
    src: "https://resizer.glanacion.com/resizer/fhK-tSVag_8UGJjPMgWrspslPoU=/768x0/filters:quality(80)/cloudfront-us-east-1.images.arcpublishing.com/lanacionar/CUXVMXQE4JD5XIXX4X3PDZAVMY.jpg",
    descripcion: "Hermosa casa moderna con jardín.",
    ubicacion: "Santiago",
    habitaciones: 3,
    costo: 250000000,
    smoke: false,
    pets: true
  },
  {
    nombre: "Departamento Centro",
    src: "https://fotos.perfil.com/2018/09/21/trim/950/534/nueva-york-09212018-366965.jpg",
    descripcion: "Departamento cercano al metro.",
    ubicacion: "Providencia",
    habitaciones: 2,
    costo: 180000000,
    smoke: true,
    pets: false
  },
  {
    nombre: "Casa Familiar",
    src: "https://images.unsplash.com/photo-1567496898669-ee935f5f647a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGNvbmRvfGVufDB8MHwwfHx8MA%3D%3D&auto=format&fit=crop&w=1000&q=60",
    descripcion: "Amplia casa ideal para familia.",
    ubicacion: "Maipú",
    habitaciones: 4,
    costo: 220000000,
    smoke: false,
    pets: true
  },
  {
    nombre: "Loft Ejecutivo",
    src: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YXBhcnRtZW50fGVufDB8MHwwfHx8MA%3D%3D&auto=format&fit=crop&w=700&q=60",
    descripcion: "Loft moderno para ejecutivos.",
    ubicacion: "Las Condes",
    habitaciones: 1,
    costo: 150000000,
    smoke: true,
    pets: false
  }
];

const propiedades_alquiler = [
  {
    nombre: "Departamento Amoblado",
    src: "https://images.unsplash.com/photo-1669071192880-0a94316e6e09?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
    descripcion: "Departamento completamente amoblado.",
    ubicacion: "Concon",
    habitaciones: 2,
    costo: 650000,
    smoke: false,
    pets: true
  },
  {
    nombre: "Casa Pequeña",
    src: "https://images.unsplash.com/photo-1745564827840-21e7899c5988?q=80&w=1139&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    descripcion: "Casa pequeña con patio.",
    ubicacion: "La Florida",
    habitaciones: 2,
    costo: 550000,
    smoke: false,
    pets: false
  },
  {
    nombre: "Studio Moderno",
    src: "https://images.unsplash.com/photo-1762088522489-d8475e31b4fe?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    descripcion: "Studio ideal para estudiante.",
    ubicacion: "Santiago Centro",
    habitaciones: 1,
    costo: 400000,
    smoke: true,
    pets: false
  },
  {
    nombre: "Casa Grande",
    src: "https://images.unsplash.com/photo-1567496898669-ee935f5f647a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGNvbmRvfGVufDB8MHwwfHx8MA%3D%3D&auto=format&fit=crop&w=1000&q=60",
    descripcion: "Gran casa con piscina.",
    ubicacion: "Peñalolén",
    habitaciones: 5,
    costo: 900000,
    smoke: true,
    pets: true
  }
];


function renderPropiedades(propiedades, containerId, limite = propiedades.length) {
  const container = document.getElementById(containerId);
  if (!container) return;

  let html = "";

  for (let i = 0; i < limite; i++) {
    const propiedad = propiedades[i];

    const smokeIcon = propiedad.smoke 
      ? `<p style="color:green;">✔ Se permite fumar</p>`
      : `<p style="color:red;">✖ No se permite fumar</p>`;

    const petsIcon = propiedad.pets
      ? `<p style="color:green;">✔ Se permiten mascotas</p>`
      : `<p style="color:red;">✖ No se permiten mascotas</p>`;

    html += `
  <div class="card">
    <img src="${propiedad.src}">
    <div class="card-body">
      <h3>${propiedad.nombre}</h3>
      <p>${propiedad.descripcion}</p>
      <p><strong>Ubicación:</strong> ${propiedad.ubicacion}</p>
      <p><strong>Habitaciones:</strong> ${propiedad.habitaciones}</p>
      <p class="price">$${propiedad.costo}</p>

      <p class="${propiedad.smoke ? 'allowed' : 'not-allowed'}">
        ${propiedad.smoke ? '✔ Se permite fumar' : '✖ No se permite fumar'}
      </p>

      <p class="${propiedad.pets ? 'allowed' : 'not-allowed'}">
        ${propiedad.pets ? '✔ Se permiten mascotas' : '✖ No se permiten mascotas'}
      </p>
    </div>
  </div>
`;
  }

  container.innerHTML = html;
}


if (document.getElementById("venta-container")) {
  if (window.location.pathname.includes("index")) {
    renderPropiedades(propiedades_venta, "venta-container", 3);
  } else {
    renderPropiedades(propiedades_venta, "venta-container");
  }
}

if (document.getElementById("alquiler-container")) {
  if (window.location.pathname.includes("index")) {
    renderPropiedades(propiedades_alquiler, "alquiler-container", 3);
  } else {
    renderPropiedades(propiedades_alquiler, "alquiler-container");
  }
}