// Catalogo inicial: 30 rocas (10 por clasificacion).
// Tupla: nombre, clasificacion, color, tono(hex), textura, composicion, formacion, descripcion
const RAW = [
  ["Granito", "Ígnea", "Gris rosado con motas negras", "#b9a8a0", "Fanerítica de grano grueso", "Cuarzo, feldespato y mica", "Enfriamiento lento del magma en el interior de la corteza", "Roca intrusiva muy dura, usada en construcción y monumentos."],
  ["Basalto", "Ígnea", "Gris oscuro a negro", "#3a3d40", "Afanítica de grano fino", "Piroxeno, plagioclasa y olivino", "Enfriamiento rápido de lava en la superficie", "Roca volcánica más común de los fondos oceánicos."],
  ["Obsidiana", "Ígnea", "Negro brillante", "#15171a", "Vítrea", "Vidrio volcánico rico en sílice", "Enfriamiento muy rápido de lava viscosa", "Vidrio natural con fractura concoidea y bordes muy cortantes."],
  ["Riolita", "Ígnea", "Rosado claro", "#cfa9a0", "Afanítica con bandeado de flujo", "Cuarzo y feldespato alcalino", "Erupciones de magma rico en sílice", "Equivalente volcánico del granito, de aspecto claro y compacto."],
  ["Andesita", "Ígnea", "Gris medio", "#7b8086", "Porfídica", "Plagioclasa, anfíbol y biotita", "Volcanismo de arcos magmáticos como la cordillera de los Andes", "Debe su nombre a los Andes y es típica de volcanes de subducción."],
  ["Diorita", "Ígnea", "Gris moteado", "#8a8d90", "Fanerítica de grano medio", "Plagioclasa y anfíbol", "Intrusión de magma de composición intermedia", "Roca de aspecto salpicado en blanco y negro, usada como piedra ornamental."],
  ["Gabro", "Ígnea", "Negro verdoso", "#2f3a36", "Fanerítica de grano grueso", "Piroxeno y plagioclasa cálcica", "Cristalización lenta de magma básico", "Constituye la parte profunda de la corteza oceánica."],
  ["Piedra pómez", "Ígnea", "Blanco crema", "#e6dfd0", "Vesicular, muy porosa", "Vidrio volcánico con gases atrapados", "Erupciones explosivas con escape rápido de gases", "Roca tan liviana que puede flotar en el agua."],
  ["Peridotita", "Ígnea", "Verde oliva", "#5d6b3f", "Fanerítica granular", "Olivino y piroxeno", "Procede del manto superior terrestre", "Principal roca del manto, aflora en zonas de colisión tectónica."],
  ["Toba volcánica", "Ígnea", "Beige grisáceo", "#c8b89a", "Piroclástica de grano fino", "Ceniza volcánica compactada", "Acumulación y consolidación de ceniza expulsada", "Roca liviana y fácil de tallar, usada en construcciones antiguas."],
  ["Arenisca", "Sedimentaria", "Ocre rojizo", "#c98a5a", "Clástica de grano medio", "Granos de cuarzo cementados", "Compactación de arena en ríos, playas y desiertos", "Muestra capas visibles y es muy usada como piedra de construcción."],
  ["Caliza", "Sedimentaria", "Blanco grisáceo", "#d8d4c8", "Bioclástica o cristalina fina", "Carbonato de calcio (calcita)", "Acumulación de restos de organismos marinos", "Suele contener fósiles y reacciona con ácidos débiles."],
  ["Lutita", "Sedimentaria", "Gris oscuro", "#55595c", "Laminada de grano muy fino", "Arcillas y limo", "Compactación de lodo en ambientes de baja energía", "Se separa en láminas delgadas y a menudo conserva fósiles."],
  ["Conglomerado", "Sedimentaria", "Multicolor", "#a68b73", "Clástica de grano grueso redondeado", "Cantos rodados en matriz arenosa", "Depósitos fluviales o costeros de alta energía", "Parece un concreto natural formado por piedras redondeadas."],
  ["Dolomita", "Sedimentaria", "Blanco amarillento", "#e0d8bf", "Cristalina granular", "Carbonato de calcio y magnesio", "Reemplazo de calcio por magnesio en calizas", "Similar a la caliza, pero reacciona poco con ácido frío."],
  ["Yeso", "Sedimentaria", "Blanco translúcido", "#ece9e1", "Cristalina masiva", "Sulfato de calcio hidratado", "Evaporación de aguas marinas o lagunares", "Tan blando que se puede rayar con la uña."],
  ["Travertino", "Sedimentaria", "Crema con vetas", "#d9c7a0", "Porosa y bandeada", "Carbonato de calcio", "Precipitación en aguas termales y manantiales", "Muy usada en revestimientos y edificios emblemáticos."],
  ["Brecha sedimentaria", "Sedimentaria", "Pardo variado", "#8f7a68", "Clástica con fragmentos angulosos", "Fragmentos angulosos cementados", "Acumulación cercana a la fuente de erosión", "Sus fragmentos angulosos indican poco transporte."],
  ["Limolita", "Sedimentaria", "Gris pardo", "#9a9488", "Clástica de grano fino", "Partículas de limo cementadas", "Sedimentación en llanuras de inundación", "Intermedia entre la arenisca y la lutita en tamaño de grano."],
  ["Carbón", "Sedimentaria", "Negro mate", "#1d1f21", "Compacta y bandeada", "Materia orgánica rica en carbono", "Transformación de vegetación enterrada", "Roca combustible de origen orgánico."],
  ["Mármol", "Metamórfica", "Blanco con vetas grises", "#ebe8e2", "Granoblástica cristalina", "Calcita recristalizada", "Metamorfismo de la caliza", "Apreciado en escultura y arquitectura por su brillo."],
  ["Gneis", "Metamórfica", "Bandas claras y oscuras", "#8d8b8a", "Bandeada (gnéisica)", "Cuarzo, feldespato y mica", "Metamorfismo regional de alto grado", "Sus bandas alternas revelan el flujo de la roca bajo presión."],
  ["Esquisto", "Metamórfica", "Gris plateado", "#7f8588", "Foliada, esquistosa", "Mica, cuarzo y clorita", "Metamorfismo regional de grado medio", "Se rompe en hojas brillantes por su abundante mica."],
  ["Pizarra", "Metamórfica", "Gris azulado", "#4b5560", "Foliada de grano muy fino", "Arcillas recristalizadas", "Metamorfismo de bajo grado de la lutita", "Se divide en placas planas, usadas en techos y pizarrones."],
  ["Cuarcita", "Metamórfica", "Blanco a rosado", "#e3d3cf", "Granoblástica muy dura", "Cuarzo recristalizado", "Metamorfismo de la arenisca", "Extremadamente resistente a la erosión y a los ácidos."],
  ["Anfibolita", "Metamórfica", "Verde oscuro", "#2f4a3e", "Foliada de grano medio", "Anfíbol y plagioclasa", "Metamorfismo de rocas básicas como el basalto", "Densa y oscura, con cristales alargados alineados."],
  ["Serpentinita", "Metamórfica", "Verde con vetas", "#4f7a54", "Masiva a foliada", "Minerales del grupo de la serpentina", "Alteración hidrotermal de rocas ultrabásicas", "Su aspecto jaspeado recuerda a la piel de una serpiente."],
  ["Filita", "Metamórfica", "Gris verdoso satinado", "#7d8f86", "Foliada con brillo sedoso", "Mica fina y clorita", "Metamorfismo entre pizarra y esquisto", "Presenta un brillo sedoso característico en sus planos."],
  ["Milonita", "Metamórfica", "Gris oscuro bandeado", "#5c5a58", "Foliada de grano muy fino", "Cuarzo y feldespato triturados", "Deformación intensa en zonas de falla", "Se forma cuando la roca es triturada por el movimiento de una falla."],
  ["Corneana", "Metamórfica", "Gris oscuro compacto", "#3f4144", "Granoblástica de grano fino", "Cuarzo, mica y feldespato", "Metamorfismo de contacto junto a intrusiones", "Roca muy dura formada por el calor de un magma cercano."],
];

const INACTIVE = [9, 19, 28];
const SLUG = { "Ígnea": "ignea", "Sedimentaria": "sedimentaria", "Metamórfica": "metamorfica" };

export const CLASSIFICATIONS = ["Ígnea", "Sedimentaria", "Metamórfica"];
export const DEFAULT_IMAGE = {
  "Ígnea": "/rocks/default-ignea.svg",
  "Sedimentaria": "/rocks/default-sedimentaria.svg",
  "Metamórfica": "/rocks/default-metamorfica.svg",
};
export const slugOf = (c) => SLUG[c];

export const TONES = RAW.map((r) => r[3]);

export const INITIAL_ROCKS = RAW.map((r, i) => {
  const id = i + 1;
  const month = String((i % 9) + 1).padStart(2, "0");
  const day = String(10 + (i % 18)).padStart(2, "0");
  return {
    id,
    name: r[0],
    classification: r[1],
    description: r[7],
    composition: r[5],
    color: r[2],
    texture: r[4],
    formation: r[6],
    image: `/rocks/rock-${id}.svg`,
    status: INACTIVE.includes(id) ? "inactive" : "active",
    registeredAt: `2026-${month}-${day}`,
  };
});
