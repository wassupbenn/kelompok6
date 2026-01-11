var wms_layers = [];


        var lyr_EsriSattelite_0 = new ol.layer.Tile({
            'title': 'Esri Sattelite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_Jalan_Kampus_1 = new ol.format.GeoJSON();
var features_Jalan_Kampus_1 = format_Jalan_Kampus_1.readFeatures(json_Jalan_Kampus_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jalan_Kampus_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jalan_Kampus_1.addFeatures(features_Jalan_Kampus_1);
var lyr_Jalan_Kampus_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jalan_Kampus_1, 
                style: style_Jalan_Kampus_1,
                popuplayertitle: 'Jalan_Kampus',
                interactive: true,
                title: '<img src="styles/legend/Jalan_Kampus_1.png" /> Jalan_Kampus'
            });
var format_Jalan_Raya_2 = new ol.format.GeoJSON();
var features_Jalan_Raya_2 = format_Jalan_Raya_2.readFeatures(json_Jalan_Raya_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jalan_Raya_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jalan_Raya_2.addFeatures(features_Jalan_Raya_2);
var lyr_Jalan_Raya_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jalan_Raya_2, 
                style: style_Jalan_Raya_2,
                popuplayertitle: 'Jalan_Raya',
                interactive: true,
                title: '<img src="styles/legend/Jalan_Raya_2.png" /> Jalan_Raya'
            });
var format_Jalur_Kendaraan1_3 = new ol.format.GeoJSON();
var features_Jalur_Kendaraan1_3 = format_Jalur_Kendaraan1_3.readFeatures(json_Jalur_Kendaraan1_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jalur_Kendaraan1_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jalur_Kendaraan1_3.addFeatures(features_Jalur_Kendaraan1_3);
var lyr_Jalur_Kendaraan1_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jalur_Kendaraan1_3, 
                style: style_Jalur_Kendaraan1_3,
                popuplayertitle: 'Jalur_Kendaraan1',
                interactive: true,
                title: '<img src="styles/legend/Jalur_Kendaraan1_3.png" /> Jalur_Kendaraan1'
            });
var format_Jalur_Kendaraan2_4 = new ol.format.GeoJSON();
var features_Jalur_Kendaraan2_4 = format_Jalur_Kendaraan2_4.readFeatures(json_Jalur_Kendaraan2_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jalur_Kendaraan2_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jalur_Kendaraan2_4.addFeatures(features_Jalur_Kendaraan2_4);
var lyr_Jalur_Kendaraan2_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jalur_Kendaraan2_4, 
                style: style_Jalur_Kendaraan2_4,
                popuplayertitle: 'Jalur_Kendaraan2',
                interactive: true,
                title: '<img src="styles/legend/Jalur_Kendaraan2_4.png" /> Jalur_Kendaraan2'
            });
var format_Trotoar_5 = new ol.format.GeoJSON();
var features_Trotoar_5 = format_Trotoar_5.readFeatures(json_Trotoar_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Trotoar_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Trotoar_5.addFeatures(features_Trotoar_5);
var lyr_Trotoar_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Trotoar_5, 
                style: style_Trotoar_5,
                popuplayertitle: 'Trotoar',
                interactive: true,
                title: '<img src="styles/legend/Trotoar_5.png" /> Trotoar'
            });
var format_Parkiran_6 = new ol.format.GeoJSON();
var features_Parkiran_6 = format_Parkiran_6.readFeatures(json_Parkiran_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Parkiran_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Parkiran_6.addFeatures(features_Parkiran_6);
var lyr_Parkiran_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Parkiran_6, 
                style: style_Parkiran_6,
                popuplayertitle: 'Parkiran',
                interactive: true,
                title: '<img src="styles/legend/Parkiran_6.png" /> Parkiran'
            });

lyr_EsriSattelite_0.setVisible(true);lyr_Jalan_Kampus_1.setVisible(true);lyr_Jalan_Raya_2.setVisible(true);lyr_Jalur_Kendaraan1_3.setVisible(true);lyr_Jalur_Kendaraan2_4.setVisible(true);lyr_Trotoar_5.setVisible(true);lyr_Parkiran_6.setVisible(true);
var layersList = [lyr_EsriSattelite_0,lyr_Jalan_Kampus_1,lyr_Jalan_Raya_2,lyr_Jalur_Kendaraan1_3,lyr_Jalur_Kendaraan2_4,lyr_Trotoar_5,lyr_Parkiran_6];
lyr_Jalan_Kampus_1.set('fieldAliases', {'Id': 'Id', 'nama_jalan': 'nama_jalan', 'jenis_jala': 'jenis_jala', 'arah': 'arah', 'fungsi': 'fungsi', });
lyr_Jalan_Raya_2.set('fieldAliases', {'Id': 'Id', 'nama_jalan': 'nama_jalan', 'jenis_jala': 'jenis_jala', 'arah': 'arah', 'fungsi': 'fungsi', });
lyr_Jalur_Kendaraan1_3.set('fieldAliases', {'Id': 'Id', 'nama_jalur': 'nama_jalur', 'jenis_jalu': 'jenis_jalu', 'arah': 'arah', });
lyr_Jalur_Kendaraan2_4.set('fieldAliases', {'Id': 'Id', 'nama_jalur': 'nama_jalur', 'jenis_jalu': 'jenis_jalu', 'arah': 'arah', });
lyr_Trotoar_5.set('fieldAliases', {'Id': 'Id', 'nama_troto': 'nama_troto', 'fungsi': 'fungsi', 'kondisi': 'kondisi', 'aksesibili': 'aksesibili', });
lyr_Parkiran_6.set('fieldAliases', {'Id': 'Id', 'nama_parki': 'nama_parki', 'jenis_park': 'jenis_park', 'kapasitas': 'kapasitas', 'status': 'status', });
lyr_Jalan_Kampus_1.set('fieldImages', {'Id': '', 'nama_jalan': '', 'jenis_jala': '', 'arah': '', 'fungsi': '', });
lyr_Jalan_Raya_2.set('fieldImages', {'Id': '', 'nama_jalan': '', 'jenis_jala': '', 'arah': '', 'fungsi': '', });
lyr_Jalur_Kendaraan1_3.set('fieldImages', {'Id': '', 'nama_jalur': '', 'jenis_jalu': '', 'arah': '', });
lyr_Jalur_Kendaraan2_4.set('fieldImages', {'Id': '', 'nama_jalur': '', 'jenis_jalu': '', 'arah': '', });
lyr_Trotoar_5.set('fieldImages', {'Id': '', 'nama_troto': '', 'fungsi': '', 'kondisi': '', 'aksesibili': '', });
lyr_Parkiran_6.set('fieldImages', {'Id': '', 'nama_parki': '', 'jenis_park': '', 'kapasitas': '', 'status': '', });
lyr_Jalan_Kampus_1.set('fieldLabels', {'Id': 'no label', 'nama_jalan': 'no label', 'jenis_jala': 'no label', 'arah': 'no label', 'fungsi': 'no label', });
lyr_Jalan_Raya_2.set('fieldLabels', {'Id': 'no label', 'nama_jalan': 'no label', 'jenis_jala': 'no label', 'arah': 'no label', 'fungsi': 'no label', });
lyr_Jalur_Kendaraan1_3.set('fieldLabels', {'Id': 'no label', 'nama_jalur': 'no label', 'jenis_jalu': 'no label', 'arah': 'no label', });
lyr_Jalur_Kendaraan2_4.set('fieldLabels', {'Id': 'no label', 'nama_jalur': 'no label', 'jenis_jalu': 'no label', 'arah': 'no label', });
lyr_Trotoar_5.set('fieldLabels', {'Id': 'no label', 'nama_troto': 'no label', 'fungsi': 'no label', 'kondisi': 'no label', 'aksesibili': 'no label', });
lyr_Parkiran_6.set('fieldLabels', {'Id': 'no label', 'nama_parki': 'no label', 'jenis_park': 'no label', 'kapasitas': 'no label', 'status': 'no label', });
lyr_Parkiran_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});