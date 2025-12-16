// ===================================================================
// ARCHIVO DE LÓGICA PRINCIPAL DEL MAPA
// ===================================================================

const mapaURL = 'peru_departamentos.geojson';

const manualCoordinates = {
    'CALLAO': { lon: -77.15, lat: -12.0 },
    'LIMA': { lon: -76.3, lat: -12.4 },
    'ICA': { lon: -75.9, lat: -14.2 },
    'PUNO': { lon: -70.15, lat: -14.5 },
    'LAMBAYEQUE': { lon: -79.8, lat: -6.8 },
    'TUMBES': { lon: -80.6, lat: -3.85 },
    'MADRE DE DIOS': { lon: -70.5, lat: -11.9 },
    'UCAYALI': { lon: -74.0, lat: -9.5 },
    'AYACUCHO': { lon: -74.4, lat: -14.1 },
    'APURIMAC': { lon: -73.1, lat: -14.4 },
    'HUANCAVELICA': { lon: -75.0, lat: -13.3 }
};

const dataMap = {};
mapaConfig.datosCrudos.trim().split('\n').forEach(line => {
    const [dep, val] = line.split('\t');
    dataMap[dep.trim()] = +val;
});

function updateFontSize() {
    const mapaDiv = document.getElementById('mapaPeru');
    if (mapaDiv && mapaDiv._fullLayout) {
        const containerWidth = mapaDiv.offsetWidth;
        const newSize = Math.max(7, Math.min(9.5, containerWidth / 65));
        Plotly.restyle('mapaPeru', { 'textfont.size': newSize }, [1, 2]);
    }
}

let timeout;
window.addEventListener('resize', () => {
    clearTimeout(timeout);
    timeout = setTimeout(updateFontSize, 150);
});

fetch(mapaURL)
    .then(r => r.json())
    .then(geojson => {
        const locations = [], z = [], customData = [];
        const annotationsBlack = { lons: [], lats: [], texts: [] };
        const annotationsWhite = { lons: [], lats: [], texts: [] };

        geojson.features.forEach(ft => {
            const name = ft.properties.NOMBDEP;
            locations.push(name);

            const val = dataMap[name] || 0;
            customData.push(val);

            let catIndex = 0;
            const categorias = mapaConfig.categorias;
            if (val >= categorias[4]) catIndex = 5;
            else if (val >= categorias[3]) catIndex = 4;
            else if (val >= categorias[2]) catIndex = 3;
            else if (val >= categorias[1]) catIndex = 2;
            else if (val >= categorias[0]) catIndex = 1;
            z.push(catIndex);

            let lon, lat;
            if (manualCoordinates[name]) {
                lon = manualCoordinates[name].lon;
                lat = manualCoordinates[name].lat;
            } else if (ft.properties.INTPTLON && ft.properties.INTPTLAT) {
                lon = ft.properties.INTPTLON;
                lat = ft.properties.INTPTLAT;
            } else {
                const coords = ft.geometry.type === 'MultiPolygon' ? ft.geometry.coordinates[0][0] : ft.geometry.coordinates[0];
                const lons = coords.map(c => c[0]), lats = coords.map(c => c[1]);
                lon = (Math.min(...lons) + Math.max(...lons)) / 2;
                lat = (Math.min(...lats) + Math.max(...lats)) / 2;
            }

            const formattedVal = val.toLocaleString('es-PE');
            const labelText = name.toUpperCase() + '<br><b>' + formattedVal + '</b>';

            if (catIndex >= 3) {
                annotationsWhite.lons.push(lon);
                annotationsWhite.lats.push(lat);
                annotationsWhite.texts.push(labelText);
            } else {
                annotationsBlack.lons.push(lon);
                annotationsBlack.lats.push(lat);
                annotationsBlack.texts.push(labelText);
            }
        });

        const choropleth = {
            type: 'choropleth',
            geojson: geojson,
            locations: locations,
            z: z,
            featureidkey: 'properties.NOMBDEP',
            zmin: 0,
            zmax: mapaConfig.colores.length - 1,
            colorscale: mapaConfig.colores.map((c, i) => [i / (mapaConfig.colores.length - 1), c]),
            showscale: false,
            marker: { line: { color: '#FFFFFF', width: 0.8 } },
            customdata: customData,
            hovertemplate: '<b>%{location}</b><br>Atendidos: %{customdata}<extra></extra>'
        };

        const createAnnotationLayer = (lons, lats, texts, color) => ({
            type: 'scattergeo',
            lon: lons,
            lat: lats,
            mode: 'text',
            text: texts,
            textfont: {
                size: 9.5,
                color: color,
                family: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
            },
            hoverinfo: 'none'
        });

        const annotationsLayerBlack = createAnnotationLayer(annotationsBlack.lons, annotationsBlack.lats, annotationsBlack.texts, '#000000');
        const annotationsLayerWhite = createAnnotationLayer(annotationsWhite.lons, annotationsWhite.lats, annotationsWhite.texts, '#FFFFFF');

        const layout = {
            geo: {
                projection: { type: 'mercator' },
                fitbounds: 'locations',
                showcountries: false,
                showcoastlines: false,
                landcolor: '#F7F7F7',
                bgcolor: 'rgba(0,0,0,0)',
                subunitcolor: '#CCCCCC',
                dragmode: false,
                scrollZoom: false
            },
            margin: { t: 0, b: 0, l: 0, r: 0 },
            showlegend: false
        };

        Plotly.newPlot('mapaPeru', [choropleth, annotationsLayerBlack, annotationsLayerWhite], layout, { responsive: true, displayModeBar: false })
            .then(function () {
                updateFontSize();
            });

        const legendDiv = document.getElementById('legend');
        mapaConfig.etiquetas.forEach((lab, i) => {
            const item = document.createElement('div');
            const box = document.createElement('span');
            box.className = 'box';
            box.style.backgroundColor = mapaConfig.colores[i];
            const label = document.createElement('span');
            label.textContent = lab;
            item.appendChild(box);
            item.appendChild(label);
            legendDiv.appendChild(item);
        });
    })
    .catch(error => console.error("Error al cargar o procesar los datos:", error));

const downloadBtn = document.getElementById('downloadButton');
downloadBtn.addEventListener('click', function () {
    const chartContainer = document.getElementById('chartContainer');
    const options = {
        scale: 3,
        useCORS: true
    };
    html2canvas(chartContainer, options).then(canvas => {
        const link = document.createElement('a');
        link.download = 'mapa_casos_atendidos_alta_resolucion.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
    });
});