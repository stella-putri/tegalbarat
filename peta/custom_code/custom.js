
(function () {
    'use strict';

    // Pastikan peta Leaflet sudah tersedia
    if (!window.L || !window.map) {
        console.error('Peta Leaflet belum ditemukan.');
        return;
    }

    // Mengambil tiga layer fasilitas dari QGIS
   
const categories = [
    {
        id: 'pendidikan',
        name: 'Pendidikan',
        layer: window.layer_pointpendidikan_11
    },
    {
        id: 'kesehatan',
        name: 'Kesehatan',
        layer: window.layer_point_kesehatan_13
    },
    {
        id: 'perbelanjaan',
        name: 'Perbelanjaan',
        layer: window.layer_point_perbelanjaan_14
    },
    {
        id: 'kuliner',
        name: 'Kuliner',
        layer: window.layer_point_kuliner_15
    },
    {
        id: 'ibadah',
        name: 'Tempat Ibadah',
        layer: window.layer_point_ibadah_16
    },
    {
        id: 'kantor',
        name: 'Kantor Pemerintahan',
        layer: window.layer_pointkantor_12
    }
];


    // Memastikan layer berhasil ditemukan
    const availableLayers = categories.filter(
        item => item.layer &&
                typeof item.layer.eachLayer === 'function'
    );

    if (availableLayers.length === 0) {
        console.error('Layer fasilitas tidak ditemukan.');
        return;
    }

    // Tampilan kotak pencarian
    const css = document.createElement('style');
    css.textContent = `
        .facility-panel {
            background: white;
            width: 285px;
            max-width: calc(100vw - 45px);
            padding: 15px;
            border-radius: 12px;
            box-shadow: 0 3px 15px rgba(0,0,0,.18);
            font-family: Arial, sans-serif;
        }

        .facility-title {
            font-size: 16px;
            font-weight: bold;
            color: #185746;
            margin-bottom: 12px;
        }

        .facility-input {
            width: 100%;
            box-sizing: border-box;
            padding: 11px;
            border: 1px solid #d6ddd9;
            border-radius: 8px;
            font-size: 13px;
            outline: none;
        }

        .facility-input:focus {
            border-color: #185746;
        }

        .facility-label {
            font-size: 13px;
            font-weight: bold;
            color: #34443d;
            margin: 14px 0 8px;
        }

        .facility-option {
            display: flex;
            align-items: center;
            gap: 8px;
            margin: 9px 0;
            font-size: 13px;
            color: #34443d;
            cursor: pointer;
        }

        .facility-option input {
            accent-color: #185746;
            width: 15px;
            height: 15px;
        }

        .facility-results {
            margin-top: 12px;
            max-height: 220px;
            overflow-y: auto;
        }

        .facility-result {
            display: block;
            width: 100%;
            text-align: left;
            background: #f5f8f6;
            border: 1px solid #edf0ee;
            border-radius: 8px;
            padding: 10px;
            margin-bottom: 6px;
            cursor: pointer;
            color: #185746;
        }

        .facility-result:hover {
            background: #e8f2ed;
        }

        .facility-result strong {
            display: block;
            font-size: 13px;
        }

        .facility-result small {
            display: block;
            color: #718078;
            margin-top: 4px;
        }

        .facility-empty {
            font-size: 12px;
            color: #777;
            padding: 8px 2px;
        }
    `;
    document.head.appendChild(css);

    // Membuat kontrol pencarian di peta
    const SearchControl = L.Control.extend({

        options: {
            position: 'topleft'
        },

        onAdd: function (map) {

            const box = L.DomUtil.create(
                'div',
                'facility-panel leaflet-control'
            );

            const title = document.createElement('div');
            title.className = 'facility-title';
            title.textContent = 'Cari Fasilitas';

            const input = document.createElement('input');
            input.className = 'facility-input';
            input.type = 'search';
            input.placeholder = 'Cari nama fasilitas...';

            const label = document.createElement('div');
            label.className = 'facility-label';
            label.textContent = 'Kategori Fasilitas';

            const filters = document.createElement('div');

            const resultsBox = document.createElement('div');
            resultsBox.className = 'facility-results';

            const helper = document.createElement('div');
            helper.className = 'facility-empty';
            helper.textContent =
                'Ketik nama fasilitas untuk mencari lokasi.';

            resultsBox.appendChild(helper);

            box.append(
                title,
                input,
                label,
                filters,
                resultsBox
            );

            // Membuat pilihan kategori
            availableLayers.forEach(item => {

                const option = document.createElement('label');
                option.className = 'facility-option';

                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.checked = map.hasLayer(item.layer);

                checkbox.addEventListener('change', function () {

                    if (this.checked) {
                        map.addLayer(item.layer);
                    } else {
                        map.removeLayer(item.layer);
                    }

                    searchFacilities();
                });

                const text = document.createElement('span');
                text.textContent = item.name;

                option.append(checkbox, text);
                filters.appendChild(option);
            });

            function searchFacilities() {

                const keyword = input.value
                    .trim()
                    .toLowerCase();

                resultsBox.replaceChildren();

                if (!keyword) {
                    helper.textContent =
                        'Ketik nama fasilitas untuk mencari lokasi.';
                    resultsBox.appendChild(helper);
                    return;
                }

                const found = [];

                availableLayers.forEach(item => {

                    // const checkbox = filters.querySelector(
                    //     'input[type="checkbox"][data-id="' +
                    //     item.id + '"]'
                    // );

                    // Hanya cari kategori yang dicentang
                    const categoryIndex =
                        availableLayers.indexOf(item);

                    const categoryCheckbox =
                        filters.querySelectorAll(
                            'input[type="checkbox"]'
                        )[categoryIndex];

                    if (!categoryCheckbox.checked) return;

                    item.layer.eachLayer(marker => {

                        const properties =
                            marker.feature &&
                            marker.feature.properties
                                ? marker.feature.properties
                                : {};

                        const name = String(
                            properties.Nama || ''
                        ).trim();

                        if (
                            name &&
                            name.toLowerCase().includes(keyword)
                        ) {
                            found.push({
                                name: name,
                                category: item.name,
                                marker: marker
                            });
                        }
                    });
                });

                if (found.length === 0) {
                    helper.textContent =
                        'Fasilitas tidak ditemukan. Coba nama lain.';
                    resultsBox.appendChild(helper);
                    return;
                }

                found.slice(0, 15).forEach(result => {

                    const button = document.createElement('button');
                    button.type = 'button';
                    button.className = 'facility-result';

                    const name = document.createElement('strong');
                    name.textContent = result.name;

                    const category = document.createElement('small');
                    category.textContent = result.category;

                    button.append(name, category);

                    button.addEventListener('click', function () {

                        const marker = result.marker;

                        if (!map.hasLayer(
                            availableLayers.find(
                                x => x.name === result.category
                            ).layer
                        )) {
                            return;
                        }

                        const location = marker.getLatLng();

                        map.flyTo(
                            location,
                            Math.max(map.getZoom(), 17),
                            { duration: 0.7 }
                        );

                        setTimeout(function () {
                            marker.openPopup();
                        }, 750);
                    });

                    resultsBox.appendChild(button);
                });

                if (found.length > 15) {
                    const more = document.createElement('div');
                    more.className = 'facility-empty';
                    more.textContent =
                        'Menampilkan 15 dari ' +
                        found.length + ' hasil.';
                    resultsBox.appendChild(more);
                }
            }

            input.addEventListener('input', searchFacilities);

            L.DomEvent.disableClickPropagation(box);
            L.DomEvent.disableScrollPropagation(box);

            return box;
        }
    });

    // Tampilkan kontrol pencarian
    new SearchControl().addTo(map);

})();
