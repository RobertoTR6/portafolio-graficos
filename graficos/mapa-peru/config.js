// ===================================================================
// ARCHIVO DE CONFIGURACIÓN DEL MAPA
// ===================================================================
// Modifica los valores en este archivo para actualizar el mapa
// sin necesidad de tocar el archivo mapa.html.
// ===================================================================

const mapaConfig = {

    // 1. INGRESO DE DATOS
    // Pega aquí tus datos con formato "DEPARTAMENTO    VALOR"
    // El separador debe ser un tabulador.
    datosCrudos: `
LIMA	9299
PIURA	605
JUNIN	558
ICA	476
CALLAO	456
ANCASH	452
LAMBAYEQUE	437
CAJAMARCA	425
AYACUCHO	323
SAN MARTIN	273
HUANUCO	259
LA LIBERTAD	259
CUSCO	201
APURIMAC	197
AREQUIPA	178
HUANCAVELICA	159
UCAYALI	144
AMAZONAS	134
PUNO	128
TUMBES	121
LORETO	113
PASCO	108
TACNA	63
MADRE DE DIOS	57
MOQUEGUA	31
`,

    // 2. ESCALAS Y ETIQUETAS
    // Define los puntos de corte para cada rango de color.
    // El número de categorías debe ser uno menos que el número de etiquetas y colores.
    categorias: [100, 250, 500, 1000, 10000],

    // Define las etiquetas que se mostrarán en la leyenda.
    etiquetas: ['1-99', '100-249', '250-499', '500-999', '1,000-9,999', '10,000+'],

    // 3. PALETA DE COLORES
    // Define los colores para cada rango, del más claro al más oscuro.
    // El número de colores debe coincidir con el número de etiquetas.
    colores: ['#FCEAEB', '#EFB8BB', '#E2868B', '#D8636A', '#CD5057', '#C23C44']

};