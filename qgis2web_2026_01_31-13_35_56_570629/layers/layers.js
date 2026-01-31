var wms_layers = [];

var lyr_Raster_0 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://mapy.geoportal.gov.pl/wss/service/PZGIK/ORTO/WMS/StandardResolution",
                              attributions: ' ',
                              params: {
                                "LAYERS": "Raster",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Raster',
                            popuplayertitle: 'Raster',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_Raster_0, 0]);
var format_Sentinel_2_1 = new ol.format.GeoJSON();
var features_Sentinel_2_1 = format_Sentinel_2_1.readFeatures(json_Sentinel_2_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sentinel_2_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sentinel_2_1.addFeatures(features_Sentinel_2_1);
var lyr_Sentinel_2_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sentinel_2_1, 
                style: style_Sentinel_2_1,
                popuplayertitle: 'Sentinel_2',
                interactive: true,
                title: '<img src="styles/legend/Sentinel_2_1.png" /> Sentinel_2'
            });
var format_VMAP_2 = new ol.format.GeoJSON();
var features_VMAP_2 = format_VMAP_2.readFeatures(json_VMAP_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_VMAP_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VMAP_2.addFeatures(features_VMAP_2);
var lyr_VMAP_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_VMAP_2, 
                style: style_VMAP_2,
                popuplayertitle: 'VMAP',
                interactive: true,
                title: '<img src="styles/legend/VMAP_2.png" /> VMAP'
            });
var format_WIG_3 = new ol.format.GeoJSON();
var features_WIG_3 = format_WIG_3.readFeatures(json_WIG_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WIG_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WIG_3.addFeatures(features_WIG_3);
var lyr_WIG_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WIG_3, 
                style: style_WIG_3,
                popuplayertitle: 'WIG',
                interactive: true,
                title: '<img src="styles/legend/WIG_3.png" /> WIG'
            });

lyr_Raster_0.setVisible(true);lyr_Sentinel_2_1.setVisible(true);lyr_VMAP_2.setVisible(true);lyr_WIG_3.setVisible(true);
var layersList = [lyr_Raster_0,lyr_Sentinel_2_1,lyr_VMAP_2,lyr_WIG_3];
lyr_Sentinel_2_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Id': 'Id', 'gridcode': 'gridcode', 'pow': 'pow', 'obw': 'obw', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr_VMAP_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'DLUG_BRZEG': 'DLUG_BRZEG', 'DLUGOSC': 'DLUGOSC', 'DOKLADNOSC': 'DOKLADNOSC', 'DOSTEPNOSC': 'DOSTEPNOSC', 'GLEBOKOSC': 'GLEBOKOSC', 'ISTNIENIE': 'ISTNIENIE', 'KAT_HYDRO': 'KAT_HYDRO', 'KAT_PLYWU': 'KAT_PLYWU', 'KAT_POJEMN': 'KAT_POJEMN', 'KAT_POLOZ': 'KAT_POLOZ', 'KAT_WODY': 'KAT_WODY', 'NAJW_WYS': 'NAJW_WYS', 'NAZWA': 'NAZWA', 'OBIEKT': 'OBIEKT', 'OPR_UPUST': 'OPR_UPUST', 'OPR_ZBURZ': 'OPR_ZBURZ', 'POCH_HYDRO': 'POCH_HYDRO', 'PRED_PRZEP': 'PRED_PRZEP', 'SREDNIA_GL': 'SREDNIA_GL', 'STAT_EKSPL': 'STAT_EKSPL', 'SZEROKOSC': 'SZEROKOSC', 'TAJNOSC': 'TAJNOSC', 'TYP_AKWED': 'TYP_AKWED', 'TYP_WYBRZ': 'TYP_WYBRZ', 'ZN_ORIENT': 'ZN_ORIENT', 'POWIERZCHN': 'POWIERZCHN', 'ID': 'ID', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', 'pow': 'pow', 'obw': 'obw', });
lyr_WIG_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Id': 'Id', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', 'pow': 'pow', 'obw': 'obw', });
lyr_Sentinel_2_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'Id': 'Range', 'gridcode': 'Range', 'pow': 'TextEdit', 'obw': 'TextEdit', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_VMAP_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'DLUG_BRZEG': 'TextEdit', 'DLUGOSC': 'TextEdit', 'DOKLADNOSC': 'TextEdit', 'DOSTEPNOSC': 'TextEdit', 'GLEBOKOSC': 'TextEdit', 'ISTNIENIE': 'TextEdit', 'KAT_HYDRO': 'TextEdit', 'KAT_PLYWU': 'TextEdit', 'KAT_POJEMN': 'TextEdit', 'KAT_POLOZ': 'TextEdit', 'KAT_WODY': 'TextEdit', 'NAJW_WYS': 'TextEdit', 'NAZWA': 'TextEdit', 'OBIEKT': 'TextEdit', 'OPR_UPUST': 'TextEdit', 'OPR_ZBURZ': 'TextEdit', 'POCH_HYDRO': 'TextEdit', 'PRED_PRZEP': 'TextEdit', 'SREDNIA_GL': 'TextEdit', 'STAT_EKSPL': 'TextEdit', 'SZEROKOSC': 'TextEdit', 'TAJNOSC': 'TextEdit', 'TYP_AKWED': 'TextEdit', 'TYP_WYBRZ': 'TextEdit', 'ZN_ORIENT': 'TextEdit', 'POWIERZCHN': 'TextEdit', 'ID': 'Range', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', 'pow': 'TextEdit', 'obw': 'TextEdit', });
lyr_WIG_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'Id': 'Range', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', 'pow': 'TextEdit', 'obw': 'TextEdit', });
lyr_Sentinel_2_1.set('fieldLabels', {'OBJECTID': 'no label', 'Id': 'no label', 'gridcode': 'no label', 'pow': 'no label', 'obw': 'no label', 'Shape_Length': 'no label', 'Shape_Area': 'no label', });
lyr_VMAP_2.set('fieldLabels', {'OBJECTID': 'no label', 'DLUG_BRZEG': 'no label', 'DLUGOSC': 'no label', 'DOKLADNOSC': 'no label', 'DOSTEPNOSC': 'no label', 'GLEBOKOSC': 'no label', 'ISTNIENIE': 'no label', 'KAT_HYDRO': 'no label', 'KAT_PLYWU': 'no label', 'KAT_POJEMN': 'no label', 'KAT_POLOZ': 'no label', 'KAT_WODY': 'no label', 'NAJW_WYS': 'no label', 'NAZWA': 'no label', 'OBIEKT': 'no label', 'OPR_UPUST': 'no label', 'OPR_ZBURZ': 'no label', 'POCH_HYDRO': 'no label', 'PRED_PRZEP': 'no label', 'SREDNIA_GL': 'no label', 'STAT_EKSPL': 'no label', 'SZEROKOSC': 'no label', 'TAJNOSC': 'no label', 'TYP_AKWED': 'no label', 'TYP_WYBRZ': 'no label', 'ZN_ORIENT': 'no label', 'POWIERZCHN': 'no label', 'ID': 'no label', 'Shape_Length': 'no label', 'Shape_Area': 'no label', 'pow': 'no label', 'obw': 'no label', });
lyr_WIG_3.set('fieldLabels', {'OBJECTID': 'inline label - visible with data', 'Id': 'no label', 'Shape_Length': 'no label', 'Shape_Area': 'no label', 'pow': 'no label', 'obw': 'no label', });
lyr_WIG_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});