ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([77.810148, 30.159109, 78.348439, 30.481314]);
var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 0.300000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Route1_Households_1 = new ol.format.GeoJSON();
var features_Route1_Households_1 = format_Route1_Households_1.readFeatures(json_Route1_Households_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Route1_Households_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Route1_Households_1.addFeatures(features_Route1_Households_1);
var lyr_Route1_Households_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Route1_Households_1, 
                style: style_Route1_Households_1,
                popuplayertitle: 'Route1_Households',
                interactive: true,
                title: '<img src="styles/legend/Route1_Households_1.png" /> Route1_Households'
            });
var format_Route1_Shortest_2 = new ol.format.GeoJSON();
var features_Route1_Shortest_2 = format_Route1_Shortest_2.readFeatures(json_Route1_Shortest_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Route1_Shortest_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Route1_Shortest_2.addFeatures(features_Route1_Shortest_2);
var lyr_Route1_Shortest_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Route1_Shortest_2, 
                style: style_Route1_Shortest_2,
                popuplayertitle: 'Route1_Shortest',
                interactive: true,
                title: '<img src="styles/legend/Route1_Shortest_2.png" /> Route1_Shortest'
            });
var format_Route2_Households_3 = new ol.format.GeoJSON();
var features_Route2_Households_3 = format_Route2_Households_3.readFeatures(json_Route2_Households_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Route2_Households_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Route2_Households_3.addFeatures(features_Route2_Households_3);
var lyr_Route2_Households_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Route2_Households_3, 
                style: style_Route2_Households_3,
                popuplayertitle: 'Route2_Households',
                interactive: true,
                title: '<img src="styles/legend/Route2_Households_3.png" /> Route2_Households'
            });
var format_Route2_Shortest_4 = new ol.format.GeoJSON();
var features_Route2_Shortest_4 = format_Route2_Shortest_4.readFeatures(json_Route2_Shortest_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Route2_Shortest_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Route2_Shortest_4.addFeatures(features_Route2_Shortest_4);
var lyr_Route2_Shortest_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Route2_Shortest_4, 
                style: style_Route2_Shortest_4,
                popuplayertitle: 'Route2_Shortest',
                interactive: true,
                title: '<img src="styles/legend/Route2_Shortest_4.png" /> Route2_Shortest'
            });
var format_Route3_Households_5 = new ol.format.GeoJSON();
var features_Route3_Households_5 = format_Route3_Households_5.readFeatures(json_Route3_Households_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Route3_Households_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Route3_Households_5.addFeatures(features_Route3_Households_5);
var lyr_Route3_Households_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Route3_Households_5, 
                style: style_Route3_Households_5,
                popuplayertitle: 'Route3_Households',
                interactive: true,
                title: '<img src="styles/legend/Route3_Households_5.png" /> Route3_Households'
            });
var format_Route3_Shortest_6 = new ol.format.GeoJSON();
var features_Route3_Shortest_6 = format_Route3_Shortest_6.readFeatures(json_Route3_Shortest_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Route3_Shortest_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Route3_Shortest_6.addFeatures(features_Route3_Shortest_6);
var lyr_Route3_Shortest_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Route3_Shortest_6, 
                style: style_Route3_Shortest_6,
                popuplayertitle: 'Route3_Shortest',
                interactive: true,
                title: '<img src="styles/legend/Route3_Shortest_6.png" /> Route3_Shortest'
            });
var format_Route4_Households_7 = new ol.format.GeoJSON();
var features_Route4_Households_7 = format_Route4_Households_7.readFeatures(json_Route4_Households_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Route4_Households_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Route4_Households_7.addFeatures(features_Route4_Households_7);
var lyr_Route4_Households_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Route4_Households_7, 
                style: style_Route4_Households_7,
                popuplayertitle: 'Route4_Households',
                interactive: true,
                title: '<img src="styles/legend/Route4_Households_7.png" /> Route4_Households'
            });
var format_Route4_Shortest_8 = new ol.format.GeoJSON();
var features_Route4_Shortest_8 = format_Route4_Shortest_8.readFeatures(json_Route4_Shortest_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Route4_Shortest_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Route4_Shortest_8.addFeatures(features_Route4_Shortest_8);
var lyr_Route4_Shortest_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Route4_Shortest_8, 
                style: style_Route4_Shortest_8,
                popuplayertitle: 'Route4_Shortest',
                interactive: true,
                title: '<img src="styles/legend/Route4_Shortest_8.png" /> Route4_Shortest'
            });
var format_Route5_Households_9 = new ol.format.GeoJSON();
var features_Route5_Households_9 = format_Route5_Households_9.readFeatures(json_Route5_Households_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Route5_Households_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Route5_Households_9.addFeatures(features_Route5_Households_9);
var lyr_Route5_Households_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Route5_Households_9, 
                style: style_Route5_Households_9,
                popuplayertitle: 'Route5_Households',
                interactive: true,
                title: '<img src="styles/legend/Route5_Households_9.png" /> Route5_Households'
            });
var format_Route5_Shortest_10 = new ol.format.GeoJSON();
var features_Route5_Shortest_10 = format_Route5_Shortest_10.readFeatures(json_Route5_Shortest_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Route5_Shortest_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Route5_Shortest_10.addFeatures(features_Route5_Shortest_10);
var lyr_Route5_Shortest_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Route5_Shortest_10, 
                style: style_Route5_Shortest_10,
                popuplayertitle: 'Route5_Shortest',
                interactive: true,
                title: '<img src="styles/legend/Route5_Shortest_10.png" /> Route5_Shortest'
            });
var format_StartEnd_11 = new ol.format.GeoJSON();
var features_StartEnd_11 = format_StartEnd_11.readFeatures(json_StartEnd_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_StartEnd_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_StartEnd_11.addFeatures(features_StartEnd_11);
var lyr_StartEnd_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_StartEnd_11, 
                style: style_StartEnd_11,
                popuplayertitle: 'Start & End',
                interactive: true,
                title: '<img src="styles/legend/StartEnd_11.png" /> Start & End'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_Route1_Households_1.setVisible(true);lyr_Route1_Shortest_2.setVisible(true);lyr_Route2_Households_3.setVisible(true);lyr_Route2_Shortest_4.setVisible(true);lyr_Route3_Households_5.setVisible(true);lyr_Route3_Shortest_6.setVisible(true);lyr_Route4_Households_7.setVisible(true);lyr_Route4_Shortest_8.setVisible(true);lyr_Route5_Households_9.setVisible(true);lyr_Route5_Shortest_10.setVisible(true);lyr_StartEnd_11.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Route1_Households_1,lyr_Route1_Shortest_2,lyr_Route2_Households_3,lyr_Route2_Shortest_4,lyr_Route3_Households_5,lyr_Route3_Shortest_6,lyr_Route4_Households_7,lyr_Route4_Shortest_8,lyr_Route5_Households_9,lyr_Route5_Shortest_10,lyr_StartEnd_11];
lyr_Route1_Households_1.set('fieldAliases', {'Drafted On': 'Drafted On', 'Submitted': 'Submitted', 'Last Modif': 'Last Modif', 'Route Numb': 'Route Numb', 'Owner Name': 'Owner Name', 'Colony/ St': 'Colony/ St', '(latitude)': '(latitude)', '(longitude': '(longitude', 'id': 'id', });
lyr_Route1_Shortest_2.set('fieldAliases', {'DIST_KM': 'DIST_KM', 'DURATION_H': 'DURATION_H', 'PROFILE': 'PROFILE', 'PREF': 'PREF', 'OPTIONS': 'OPTIONS', 'id': 'id', });
lyr_Route2_Households_3.set('fieldAliases', {'Drafted On': 'Drafted On', 'Submitted': 'Submitted', 'Route Numb': 'Route Numb', 'Owner Name': 'Owner Name', 'Colony/ St': 'Colony/ St', '(latitude)': '(latitude)', '(longitude': '(longitude', 'id': 'id', });
lyr_Route2_Shortest_4.set('fieldAliases', {'DIST_KM': 'DIST_KM', 'DURATION_H': 'DURATION_H', 'PROFILE': 'PROFILE', 'PREF': 'PREF', 'OPTIONS': 'OPTIONS', 'id': 'id', });
lyr_Route3_Households_5.set('fieldAliases', {'Deployment': 'Deployment', 'Enumerator': 'Enumerator', 'Status': 'Status', 'Response C': 'Response C', 'Drafted On': 'Drafted On', 'Submitted': 'Submitted', 'Draft Name': 'Draft Name', 'Last Modif': 'Last Modif', 'Last Mod_1': 'Last Mod_1', 'IP Address': 'IP Address', 'Route Numb': 'Route Numb', 'Owner Name': 'Owner Name', 'Colony/ St': 'Colony/ St', '(latitude)': '(latitude)', '(longitude': '(longitude', '-1': '-1', '-2': '-2', '-3': '-3', '-4': '-4', '-5': '-5', '(latitud_1': '(latitud_1', '(longitu_1': '(longitu_1', '-6': '-6', '-7': '-7', });
lyr_Route3_Shortest_6.set('fieldAliases', {'DIST_KM': 'DIST_KM', 'DURATION_H': 'DURATION_H', 'PROFILE': 'PROFILE', 'PREF': 'PREF', 'OPTIONS': 'OPTIONS', 'id': 'id', });
lyr_Route4_Households_7.set('fieldAliases', {'Drafted On': 'Drafted On', 'Submitted': 'Submitted', 'Last Modif': 'Last Modif', 'Route Numb': 'Route Numb', 'Owner Name': 'Owner Name', 'Colony/ St': 'Colony/ St', '(latitude)': '(latitude)', '(longitude': '(longitude', });
lyr_Route4_Shortest_8.set('fieldAliases', {'DIST_KM': 'DIST_KM', 'DURATION_H': 'DURATION_H', 'PROFILE': 'PROFILE', 'PREF': 'PREF', 'OPTIONS': 'OPTIONS', 'id': 'id', });
lyr_Route5_Households_9.set('fieldAliases', {'Drafted On': 'Drafted On', 'Submitted': 'Submitted', 'Last Modif': 'Last Modif', 'Route Numb': 'Route Numb', 'Owner Name': 'Owner Name', 'Colony/ St': 'Colony/ St', '(latitude)': '(latitude)', '(longitude': '(longitude', });
lyr_Route5_Shortest_10.set('fieldAliases', {'DIST_KM': 'DIST_KM', 'DURATION_H': 'DURATION_H', 'PROFILE': 'PROFILE', 'PREF': 'PREF', 'OPTIONS': 'OPTIONS', 'id': 'id', });
lyr_StartEnd_11.set('fieldAliases', {'id': 'id', 'name': 'name', });
lyr_Route1_Households_1.set('fieldImages', {'Drafted On': 'TextEdit', 'Submitted': 'TextEdit', 'Last Modif': 'TextEdit', 'Route Numb': 'TextEdit', 'Owner Name': 'TextEdit', 'Colony/ St': 'TextEdit', '(latitude)': 'TextEdit', '(longitude': 'TextEdit', 'id': 'Range', });
lyr_Route1_Shortest_2.set('fieldImages', {'DIST_KM': 'TextEdit', 'DURATION_H': 'TextEdit', 'PROFILE': 'TextEdit', 'PREF': 'TextEdit', 'OPTIONS': 'TextEdit', 'id': 'TextEdit', });
lyr_Route2_Households_3.set('fieldImages', {'Drafted On': 'TextEdit', 'Submitted': 'TextEdit', 'Route Numb': 'TextEdit', 'Owner Name': 'TextEdit', 'Colony/ St': 'TextEdit', '(latitude)': 'TextEdit', '(longitude': 'TextEdit', 'id': 'Range', });
lyr_Route2_Shortest_4.set('fieldImages', {'DIST_KM': 'TextEdit', 'DURATION_H': 'TextEdit', 'PROFILE': 'TextEdit', 'PREF': 'TextEdit', 'OPTIONS': 'TextEdit', 'id': 'TextEdit', });
lyr_Route3_Households_5.set('fieldImages', {'Deployment': 'TextEdit', 'Enumerator': 'TextEdit', 'Status': 'TextEdit', 'Response C': 'TextEdit', 'Drafted On': 'TextEdit', 'Submitted': 'TextEdit', 'Draft Name': 'TextEdit', 'Last Modif': 'TextEdit', 'Last Mod_1': 'TextEdit', 'IP Address': 'TextEdit', 'Route Numb': 'TextEdit', 'Owner Name': 'TextEdit', 'Colony/ St': 'TextEdit', '(latitude)': 'TextEdit', '(longitude': 'TextEdit', '-1': 'TextEdit', '-2': 'TextEdit', '-3': 'TextEdit', '-4': 'TextEdit', '-5': 'TextEdit', '(latitud_1': 'TextEdit', '(longitu_1': 'TextEdit', '-6': 'TextEdit', '-7': 'TextEdit', });
lyr_Route3_Shortest_6.set('fieldImages', {'DIST_KM': 'TextEdit', 'DURATION_H': 'TextEdit', 'PROFILE': 'TextEdit', 'PREF': 'TextEdit', 'OPTIONS': 'TextEdit', 'id': 'TextEdit', });
lyr_Route4_Households_7.set('fieldImages', {'Drafted On': 'TextEdit', 'Submitted': 'TextEdit', 'Last Modif': 'TextEdit', 'Route Numb': 'TextEdit', 'Owner Name': 'TextEdit', 'Colony/ St': 'TextEdit', '(latitude)': 'TextEdit', '(longitude': 'TextEdit', });
lyr_Route4_Shortest_8.set('fieldImages', {'DIST_KM': 'TextEdit', 'DURATION_H': 'TextEdit', 'PROFILE': 'TextEdit', 'PREF': 'TextEdit', 'OPTIONS': 'TextEdit', 'id': 'TextEdit', });
lyr_Route5_Households_9.set('fieldImages', {'Drafted On': 'TextEdit', 'Submitted': 'TextEdit', 'Last Modif': 'TextEdit', 'Route Numb': 'TextEdit', 'Owner Name': 'TextEdit', 'Colony/ St': 'TextEdit', '(latitude)': 'TextEdit', '(longitude': 'TextEdit', });
lyr_Route5_Shortest_10.set('fieldImages', {'DIST_KM': 'TextEdit', 'DURATION_H': 'TextEdit', 'PROFILE': 'TextEdit', 'PREF': 'TextEdit', 'OPTIONS': 'TextEdit', 'id': 'TextEdit', });
lyr_StartEnd_11.set('fieldImages', {'id': 'TextEdit', 'name': 'TextEdit', });
lyr_Route1_Households_1.set('fieldLabels', {'Drafted On': 'no label', 'Submitted': 'no label', 'Last Modif': 'no label', 'Route Numb': 'no label', 'Owner Name': 'inline label - visible with data', 'Colony/ St': 'inline label - visible with data', '(latitude)': 'no label', '(longitude': 'no label', 'id': 'no label', });
lyr_Route1_Shortest_2.set('fieldLabels', {'DIST_KM': 'inline label - visible with data', 'DURATION_H': 'inline label - visible with data', 'PROFILE': 'no label', 'PREF': 'no label', 'OPTIONS': 'no label', 'id': 'no label', });
lyr_Route2_Households_3.set('fieldLabels', {'Drafted On': 'no label', 'Submitted': 'no label', 'Route Numb': 'no label', 'Owner Name': 'inline label - visible with data', 'Colony/ St': 'inline label - visible with data', '(latitude)': 'no label', '(longitude': 'no label', 'id': 'no label', });
lyr_Route2_Shortest_4.set('fieldLabels', {'DIST_KM': 'inline label - always visible', 'DURATION_H': 'inline label - always visible', 'PROFILE': 'no label', 'PREF': 'no label', 'OPTIONS': 'no label', 'id': 'no label', });
lyr_Route3_Households_5.set('fieldLabels', {'Deployment': 'no label', 'Enumerator': 'no label', 'Status': 'no label', 'Response C': 'no label', 'Drafted On': 'no label', 'Submitted': 'no label', 'Draft Name': 'no label', 'Last Modif': 'no label', 'Last Mod_1': 'no label', 'IP Address': 'no label', 'Route Numb': 'no label', 'Owner Name': 'inline label - visible with data', 'Colony/ St': 'inline label - visible with data', '(latitude)': 'no label', '(longitude': 'no label', '-1': 'no label', '-2': 'no label', '-3': 'no label', '-4': 'no label', '-5': 'no label', '(latitud_1': 'no label', '(longitu_1': 'no label', '-6': 'no label', '-7': 'no label', });
lyr_Route3_Shortest_6.set('fieldLabels', {'DIST_KM': 'inline label - visible with data', 'DURATION_H': 'inline label - visible with data', 'PROFILE': 'no label', 'PREF': 'no label', 'OPTIONS': 'no label', 'id': 'no label', });
lyr_Route4_Households_7.set('fieldLabels', {'Drafted On': 'no label', 'Submitted': 'no label', 'Last Modif': 'no label', 'Route Numb': 'no label', 'Owner Name': 'inline label - visible with data', 'Colony/ St': 'inline label - visible with data', '(latitude)': 'no label', '(longitude': 'no label', });
lyr_Route4_Shortest_8.set('fieldLabels', {'DIST_KM': 'inline label - visible with data', 'DURATION_H': 'inline label - visible with data', 'PROFILE': 'no label', 'PREF': 'no label', 'OPTIONS': 'no label', 'id': 'no label', });
lyr_Route5_Households_9.set('fieldLabels', {'Drafted On': 'no label', 'Submitted': 'no label', 'Last Modif': 'no label', 'Route Numb': 'no label', 'Owner Name': 'inline label - visible with data', 'Colony/ St': 'inline label - visible with data', '(latitude)': 'no label', '(longitude': 'no label', });
lyr_Route5_Shortest_10.set('fieldLabels', {'DIST_KM': 'inline label - visible with data', 'DURATION_H': 'inline label - visible with data', 'PROFILE': 'no label', 'PREF': 'no label', 'OPTIONS': 'no label', 'id': 'no label', });
lyr_StartEnd_11.set('fieldLabels', {'id': 'no label', 'name': 'inline label - visible with data', });
lyr_StartEnd_11.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});