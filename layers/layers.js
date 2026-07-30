var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 0.609000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Area_1 = new ol.format.GeoJSON();
var features_Area_1 = format_Area_1.readFeatures(json_Area_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Area_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Area_1.addFeatures(features_Area_1);
var lyr_Area_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Area_1, 
                style: style_Area_1,
                popuplayertitle: 'Area',
                interactive: false,
    title: 'Area<br />\
    <img src="styles/legend/Area_1_0.png" /> Mer<br />\
    <img src="styles/legend/Area_1_1.png" /> Terre<br />' });
var format_Building_2 = new ol.format.GeoJSON();
var features_Building_2 = format_Building_2.readFeatures(json_Building_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Building_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Building_2.addFeatures(features_Building_2);
var lyr_Building_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Building_2, 
                style: style_Building_2,
                popuplayertitle: 'Building',
                interactive: false,
                title: '<img src="styles/legend/Building_2.png" /> Building'
            });
var format_Roads_3 = new ol.format.GeoJSON();
var features_Roads_3 = format_Roads_3.readFeatures(json_Roads_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Roads_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Roads_3.addFeatures(features_Roads_3);
var lyr_Roads_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Roads_3, 
                style: style_Roads_3,
                popuplayertitle: 'Roads',
                interactive: false,
                title: '<img src="styles/legend/Roads_3.png" /> Roads'
            });
var format_Parking_4 = new ol.format.GeoJSON();
var features_Parking_4 = format_Parking_4.readFeatures(json_Parking_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Parking_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Parking_4.addFeatures(features_Parking_4);
var lyr_Parking_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Parking_4, 
                style: style_Parking_4,
                popuplayertitle: 'Parking',
                interactive: false,
                title: '<img src="styles/legend/Parking_4.png" /> Parking'
            });
var format_Parkingpoints_5 = new ol.format.GeoJSON();
var features_Parkingpoints_5 = format_Parkingpoints_5.readFeatures(json_Parkingpoints_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Parkingpoints_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Parkingpoints_5.addFeatures(features_Parkingpoints_5);
var lyr_Parkingpoints_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Parkingpoints_5, 
                style: style_Parkingpoints_5,
                popuplayertitle: 'Parking points',
                interactive: false,
    title: 'Parking points<br />\
    <img src="styles/legend/Parkingpoints_5_0.png" /> Moto<br />\
    <img src="styles/legend/Parkingpoints_5_1.png" /> Voiture<br />\
    <img src="styles/legend/Parkingpoints_5_2.png" /> Voiture Elec<br />' });
var format_Pompier_6 = new ol.format.GeoJSON();
var features_Pompier_6 = format_Pompier_6.readFeatures(json_Pompier_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pompier_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pompier_6.addFeatures(features_Pompier_6);
var lyr_Pompier_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pompier_6, 
                style: style_Pompier_6,
                popuplayertitle: 'Pompier',
                interactive: false,
                title: '<img src="styles/legend/Pompier_6.png" /> Pompier'
            });
var format_Offices_7 = new ol.format.GeoJSON();
var features_Offices_7 = format_Offices_7.readFeatures(json_Offices_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Offices_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Offices_7.addFeatures(features_Offices_7);
var lyr_Offices_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Offices_7, 
                style: style_Offices_7,
                popuplayertitle: 'Offices',
                interactive: false,
                title: '<img src="styles/legend/Offices_7.png" /> Offices'
            });
var format_YachtingVillage_8 = new ol.format.GeoJSON();
var features_YachtingVillage_8 = format_YachtingVillage_8.readFeatures(json_YachtingVillage_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_YachtingVillage_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_YachtingVillage_8.addFeatures(features_YachtingVillage_8);
var lyr_YachtingVillage_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_YachtingVillage_8, 
                style: style_YachtingVillage_8,
                popuplayertitle: 'Yachting Village',
                interactive: false,
                title: '<img src="styles/legend/YachtingVillage_8.png" /> Yachting Village'
            });
var format_PaintCabin_9 = new ol.format.GeoJSON();
var features_PaintCabin_9 = format_PaintCabin_9.readFeatures(json_PaintCabin_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PaintCabin_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PaintCabin_9.addFeatures(features_PaintCabin_9);
var lyr_PaintCabin_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PaintCabin_9, 
                style: style_PaintCabin_9,
                popuplayertitle: 'Paint Cabin',
                interactive: false,
                title: '<img src="styles/legend/PaintCabin_9.png" /> Paint Cabin'
            });
var format_Nef_10 = new ol.format.GeoJSON();
var features_Nef_10 = format_Nef_10.readFeatures(json_Nef_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Nef_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Nef_10.addFeatures(features_Nef_10);
var lyr_Nef_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Nef_10, 
                style: style_Nef_10,
                popuplayertitle: 'Nef',
                interactive: false,
                title: '<img src="styles/legend/Nef_10.png" /> Nef'
            });
var format_HardstandingArea_11 = new ol.format.GeoJSON();
var features_HardstandingArea_11 = format_HardstandingArea_11.readFeatures(json_HardstandingArea_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HardstandingArea_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HardstandingArea_11.addFeatures(features_HardstandingArea_11);
var lyr_HardstandingArea_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HardstandingArea_11, 
                style: style_HardstandingArea_11,
                popuplayertitle: 'Hardstanding Area',
                interactive: false,
                title: '<img src="styles/legend/HardstandingArea_11.png" /> Hardstanding Area'
            });
var format_Drydock_12 = new ol.format.GeoJSON();
var features_Drydock_12 = format_Drydock_12.readFeatures(json_Drydock_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Drydock_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Drydock_12.addFeatures(features_Drydock_12);
var lyr_Drydock_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Drydock_12, 
                style: style_Drydock_12,
                popuplayertitle: 'Dry dock',
                interactive: false,
                title: '<img src="styles/legend/Drydock_12.png" /> Dry dock'
            });
var format_AOTMB92_13 = new ol.format.GeoJSON();
var features_AOTMB92_13 = format_AOTMB92_13.readFeatures(json_AOTMB92_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AOTMB92_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AOTMB92_13.addFeatures(features_AOTMB92_13);
var lyr_AOTMB92_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AOTMB92_13, 
                style: style_AOTMB92_13,
                popuplayertitle: 'AOT MB92',
                interactive: false,
                title: '<img src="styles/legend/AOTMB92_13.png" /> AOT MB92'
            });
var format_MB92WorkshopOffices_14 = new ol.format.GeoJSON();
var features_MB92WorkshopOffices_14 = format_MB92WorkshopOffices_14.readFeatures(json_MB92WorkshopOffices_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MB92WorkshopOffices_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MB92WorkshopOffices_14.addFeatures(features_MB92WorkshopOffices_14);
var lyr_MB92WorkshopOffices_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MB92WorkshopOffices_14, 
                style: style_MB92WorkshopOffices_14,
                popuplayertitle: 'MB92 Workshop & Offices',
                interactive: false,
    title: 'MB92 Workshop & Offices<br />\
    <img src="styles/legend/MB92WorkshopOffices_14_0.png" /> Algeco<br />\
    <img src="styles/legend/MB92WorkshopOffices_14_1.png" /> Atelier<br />\
    <img src="styles/legend/MB92WorkshopOffices_14_2.png" /> Main Office<br />' });
var format_Stairs_15 = new ol.format.GeoJSON();
var features_Stairs_15 = format_Stairs_15.readFeatures(json_Stairs_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Stairs_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Stairs_15.addFeatures(features_Stairs_15);
var lyr_Stairs_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Stairs_15,
maxResolution:0.5600893230452393,
 
                style: style_Stairs_15,
                popuplayertitle: 'Stairs',
                interactive: false,
    title: 'Stairs<br />\
    <img src="styles/legend/Stairs_15_0.png" /> Lift<br />\
    <img src="styles/legend/Stairs_15_1.png" /> Stair<br />' });
var format_WasteCollectionPoint_16 = new ol.format.GeoJSON();
var features_WasteCollectionPoint_16 = format_WasteCollectionPoint_16.readFeatures(json_WasteCollectionPoint_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WasteCollectionPoint_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WasteCollectionPoint_16.addFeatures(features_WasteCollectionPoint_16);
var lyr_WasteCollectionPoint_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WasteCollectionPoint_16, 
                style: style_WasteCollectionPoint_16,
                popuplayertitle: 'Waste Collection Point',
                interactive: false,
                title: '<img src="styles/legend/WasteCollectionPoint_16.png" /> Waste Collection Point'
            });
var format_WasteCollection_17 = new ol.format.GeoJSON();
var features_WasteCollection_17 = format_WasteCollection_17.readFeatures(json_WasteCollection_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WasteCollection_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WasteCollection_17.addFeatures(features_WasteCollection_17);
var lyr_WasteCollection_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WasteCollection_17, 
                style: style_WasteCollection_17,
                popuplayertitle: 'Waste Collection',
                interactive: false,
                title: '<img src="styles/legend/WasteCollection_17.png" /> Waste Collection'
            });
var format_gantry_crane_18 = new ol.format.GeoJSON();
var features_gantry_crane_18 = format_gantry_crane_18.readFeatures(json_gantry_crane_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_gantry_crane_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_gantry_crane_18.addFeatures(features_gantry_crane_18);
var lyr_gantry_crane_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_gantry_crane_18, 
                style: style_gantry_crane_18,
                popuplayertitle: 'gantry_crane',
                interactive: false,
                title: '<img src="styles/legend/gantry_crane_18.png" /> gantry_crane'
            });
var format_Entertainment_19 = new ol.format.GeoJSON();
var features_Entertainment_19 = format_Entertainment_19.readFeatures(json_Entertainment_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Entertainment_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Entertainment_19.addFeatures(features_Entertainment_19);
var lyr_Entertainment_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Entertainment_19, 
                style: style_Entertainment_19,
                popuplayertitle: 'Entertainment',
                interactive: true,
    title: 'Entertainment<br />\
    <img src="styles/legend/Entertainment_19_0.png" /> Sport Center<br />\
    <img src="styles/legend/Entertainment_19_1.png" /> Wellness Room<br />\
    <img src="styles/legend/Entertainment_19_2.png" /> Crew Lounge<br />' });
var format_FoodServices_20 = new ol.format.GeoJSON();
var features_FoodServices_20 = format_FoodServices_20.readFeatures(json_FoodServices_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FoodServices_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FoodServices_20.addFeatures(features_FoodServices_20);
var lyr_FoodServices_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FoodServices_20, 
                style: style_FoodServices_20,
                popuplayertitle: 'Food Services',
                interactive: true,
    title: 'Food Services<br />\
    <img src="styles/legend/FoodServices_20_0.png" /> Break Room 0<br />\
    <img src="styles/legend/FoodServices_20_1.png" /> Exterior Coffee Area<br />\
    <img src="styles/legend/FoodServices_20_2.png" /> Break Room<br />\
    <img src="styles/legend/FoodServices_20_3.png" /> Caféteria<br />' });
var format_Sanitary_21 = new ol.format.GeoJSON();
var features_Sanitary_21 = format_Sanitary_21.readFeatures(json_Sanitary_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sanitary_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sanitary_21.addFeatures(features_Sanitary_21);
var lyr_Sanitary_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sanitary_21, 
                style: style_Sanitary_21,
                popuplayertitle: 'Sanitary',
                interactive: true,
    title: 'Sanitary<br />\
    <img src="styles/legend/Sanitary_21_0.png" /> WC 0<br />' });
var format_MeetingRoom_22 = new ol.format.GeoJSON();
var features_MeetingRoom_22 = format_MeetingRoom_22.readFeatures(json_MeetingRoom_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MeetingRoom_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MeetingRoom_22.addFeatures(features_MeetingRoom_22);
var lyr_MeetingRoom_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MeetingRoom_22, 
                style: style_MeetingRoom_22,
                popuplayertitle: 'Meeting Room',
                interactive: true,
    title: 'Meeting Room<br />\
    <img src="styles/legend/MeetingRoom_22_0.png" /> DDN Meeting Room 2<br />\
    <img src="styles/legend/MeetingRoom_22_1.png" /> DDS Meeting Room 2<br />\
    <img src="styles/legend/MeetingRoom_22_2.png" /> DDS Meeting Room 3<br />\
    <img src="styles/legend/MeetingRoom_22_3.png" /> HSE Meeting Room<br />\
    <img src="styles/legend/MeetingRoom_22_4.png" /> Atlas Meeting Room<br />\
    <img src="styles/legend/MeetingRoom_22_5.png" /> 300T Meeting Room<br />\
    <img src="styles/legend/MeetingRoom_22_6.png" /> DDN Meeting Room 1<br />\
    <img src="styles/legend/MeetingRoom_22_7.png" /> DDS Meeting Room 1<br />\
    <img src="styles/legend/MeetingRoom_22_8.png" /> DDS Interior Meeting Room<br />\
    <img src="styles/legend/MeetingRoom_22_9.png" /> Coating Meeting Room<br />\
    <img src="styles/legend/MeetingRoom_22_10.png" /> 2000T Meeting Room<br />\
    <img src="styles/legend/MeetingRoom_22_11.png" /> Saint Tropez<br />\
    <img src="styles/legend/MeetingRoom_22_12.png" /> Portofino<br />\
    <img src="styles/legend/MeetingRoom_22_13.png" /> Sorbonne<br />\
    <img src="styles/legend/MeetingRoom_22_14.png" /> Gustavia<br />\
    <img src="styles/legend/MeetingRoom_22_15.png" /> Mugel<br />\
    <img src="styles/legend/MeetingRoom_22_16.png" /> Porto Cervo<br />\
    <img src="styles/legend/MeetingRoom_22_17.png" /> Capri<br />\
    <img src="styles/legend/MeetingRoom_22_18.png" /> Bonifacio<br />' });
var group_MB92Facilities = new ol.layer.Group({
                                layers: [lyr_AOTMB92_13,lyr_MB92WorkshopOffices_14,lyr_Stairs_15,],
                                fold: 'open',
                                title: ''});
var group_Gantrycrane = new ol.layer.Group({
                                layers: [lyr_gantry_crane_18,],
                                fold: 'open',
                                title: ''});
var group_WasteCollectionPoint = new ol.layer.Group({
                                layers: [lyr_WasteCollectionPoint_16,lyr_WasteCollection_17,],
                                fold: 'close',
                                title: ''});
var group_LCSFacilities = new ol.layer.Group({
                                layers: [lyr_Pompier_6,lyr_Offices_7,lyr_YachtingVillage_8,lyr_PaintCabin_9,lyr_Nef_10,lyr_HardstandingArea_11,lyr_Drydock_12,],
                                fold: 'close',
                                title: ''});
var group_Parking = new ol.layer.Group({
                                layers: [lyr_Parking_4,lyr_Parkingpoints_5,],
                                fold: 'open',
                                title: ''});
var group_0Fonddecarte = new ol.layer.Group({
                                layers: [lyr_OSMStandard_0,lyr_Area_1,lyr_Building_2,lyr_Roads_3,],
                                fold: 'close',
                                title: ''});

lyr_OSMStandard_0.setVisible(true);lyr_Area_1.setVisible(true);lyr_Building_2.setVisible(true);lyr_Roads_3.setVisible(true);lyr_Parking_4.setVisible(true);lyr_Parkingpoints_5.setVisible(true);lyr_Pompier_6.setVisible(true);lyr_Offices_7.setVisible(true);lyr_YachtingVillage_8.setVisible(true);lyr_PaintCabin_9.setVisible(true);lyr_Nef_10.setVisible(true);lyr_HardstandingArea_11.setVisible(true);lyr_Drydock_12.setVisible(true);lyr_AOTMB92_13.setVisible(true);lyr_MB92WorkshopOffices_14.setVisible(true);lyr_Stairs_15.setVisible(true);lyr_WasteCollectionPoint_16.setVisible(true);lyr_WasteCollection_17.setVisible(true);lyr_gantry_crane_18.setVisible(true);lyr_Entertainment_19.setVisible(false);lyr_FoodServices_20.setVisible(false);lyr_Sanitary_21.setVisible(false);lyr_MeetingRoom_22.setVisible(false);
var layersList = [group_0Fonddecarte,group_Parking,group_LCSFacilities,group_MB92Facilities,group_WasteCollectionPoint,group_Gantrycrane,lyr_Entertainment_19,lyr_FoodServices_20,lyr_Sanitary_21,lyr_MeetingRoom_22];
lyr_Area_1.set('fieldAliases', {'id': 'id', 'insee': 'insee', 'nom': 'nom', 'wikipedia': 'wikipedia', 'surf_ha': 'surf_ha', });
lyr_Building_2.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'type': 'type', });
lyr_Roads_3.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'ref': 'ref', 'oneway': 'oneway', 'maxspeed': 'maxspeed', 'layer': 'layer', 'bridge': 'bridge', 'tunnel': 'tunnel', });
lyr_Parking_4.set('fieldAliases', {'id': 'id', 'Parking': 'Parking', });
lyr_Parkingpoints_5.set('fieldAliases', {'id': 'id', 'Parking': 'Parking', });
lyr_Pompier_6.set('fieldAliases', {'Text': 'Text', 'Url': 'Url', });
lyr_Offices_7.set('fieldAliases', {'Zone': 'Zone', 'Url': 'Url', });
lyr_YachtingVillage_8.set('fieldAliases', {'Zone': 'Zone', 'Url': 'Url', });
lyr_PaintCabin_9.set('fieldAliases', {'Zone': 'Zone', });
lyr_Nef_10.set('fieldAliases', {'Zone': 'Zone', });
lyr_HardstandingArea_11.set('fieldAliases', {'Zone': 'Zone', 'Url': 'Url', });
lyr_Drydock_12.set('fieldAliases', {'Zone': 'Zone', 'Url': 'Url', });
lyr_AOTMB92_13.set('fieldAliases', {'Entreprise': 'Entreprise', 'Url': 'Url', 'Logo': 'Logo', });
lyr_MB92WorkshopOffices_14.set('fieldAliases', {'Type': 'Type', });
lyr_Stairs_15.set('fieldAliases', {'EntityHand': 'EntityHand', 'Text': 'Text', });
lyr_WasteCollectionPoint_16.set('fieldAliases', {'Indic': 'Indic', });
lyr_WasteCollection_17.set('fieldAliases', {'Indic': 'Indic', });
lyr_gantry_crane_18.set('fieldAliases', {'id': 'id', });
lyr_Entertainment_19.set('fieldAliases', {'Indication': 'Indication', 'Level': 'Level', 'Service': 'Service', 'Groupe': 'Groupe', });
lyr_FoodServices_20.set('fieldAliases', {'Indication': 'Indication', 'Level': 'Level', 'Service': 'Service', 'Groupe': 'Groupe', });
lyr_Sanitary_21.set('fieldAliases', {'Indication': 'Indication', 'Level': 'Level', 'Service': 'Service', 'Groupe': 'Groupe', });
lyr_MeetingRoom_22.set('fieldAliases', {'Indication': 'Indication', 'Level': 'Level', 'Service': 'Service', 'Groupe': 'Groupe', });
lyr_Area_1.set('fieldImages', {'id': 'TextEdit', 'insee': 'TextEdit', 'nom': 'TextEdit', 'wikipedia': 'TextEdit', 'surf_ha': 'TextEdit', });
lyr_Building_2.set('fieldImages', {'osm_id': 'TextEdit', 'code': 'Range', 'fclass': 'TextEdit', 'name': 'TextEdit', 'type': 'TextEdit', });
lyr_Roads_3.set('fieldImages', {'osm_id': 'TextEdit', 'code': 'Range', 'fclass': 'TextEdit', 'name': 'TextEdit', 'ref': 'TextEdit', 'oneway': 'TextEdit', 'maxspeed': 'Range', 'layer': 'TextEdit', 'bridge': 'TextEdit', 'tunnel': 'TextEdit', });
lyr_Parking_4.set('fieldImages', {'id': 'TextEdit', 'Parking': 'TextEdit', });
lyr_Parkingpoints_5.set('fieldImages', {'id': 'TextEdit', 'Parking': 'TextEdit', });
lyr_Pompier_6.set('fieldImages', {'Text': 'TextEdit', 'Url': 'TextEdit', });
lyr_Offices_7.set('fieldImages', {'Zone': 'TextEdit', 'Url': 'TextEdit', });
lyr_YachtingVillage_8.set('fieldImages', {'Zone': 'TextEdit', 'Url': 'TextEdit', });
lyr_PaintCabin_9.set('fieldImages', {'Zone': 'TextEdit', });
lyr_Nef_10.set('fieldImages', {'Zone': 'TextEdit', });
lyr_HardstandingArea_11.set('fieldImages', {'Zone': 'TextEdit', 'Url': 'TextEdit', });
lyr_Drydock_12.set('fieldImages', {'Zone': 'TextEdit', 'Url': 'TextEdit', });
lyr_AOTMB92_13.set('fieldImages', {'Entreprise': 'TextEdit', 'Url': 'TextEdit', 'Logo': 'ExternalResource', });
lyr_MB92WorkshopOffices_14.set('fieldImages', {'Type': 'TextEdit', });
lyr_Stairs_15.set('fieldImages', {'EntityHand': 'TextEdit', 'Text': 'TextEdit', });
lyr_WasteCollectionPoint_16.set('fieldImages', {'Indic': 'TextEdit', });
lyr_WasteCollection_17.set('fieldImages', {'Indic': 'TextEdit', });
lyr_gantry_crane_18.set('fieldImages', {'id': 'TextEdit', });
lyr_Entertainment_19.set('fieldImages', {'Indication': 'TextEdit', 'Level': 'TextEdit', 'Service': 'TextEdit', 'Groupe': 'TextEdit', });
lyr_FoodServices_20.set('fieldImages', {'Indication': 'TextEdit', 'Level': 'TextEdit', 'Service': 'TextEdit', 'Groupe': 'TextEdit', });
lyr_Sanitary_21.set('fieldImages', {'Indication': 'TextEdit', 'Level': 'TextEdit', 'Service': 'TextEdit', 'Groupe': 'TextEdit', });
lyr_MeetingRoom_22.set('fieldImages', {'Indication': 'TextEdit', 'Level': 'TextEdit', 'Service': 'TextEdit', 'Groupe': 'TextEdit', });
lyr_Area_1.set('fieldLabels', {'id': 'no label', 'insee': 'no label', 'nom': 'no label', 'wikipedia': 'no label', 'surf_ha': 'no label', });
lyr_Building_2.set('fieldLabels', {'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', 'type': 'no label', });
lyr_Roads_3.set('fieldLabels', {'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', 'ref': 'no label', 'oneway': 'no label', 'maxspeed': 'no label', 'layer': 'no label', 'bridge': 'no label', 'tunnel': 'no label', });
lyr_Parking_4.set('fieldLabels', {'id': 'no label', 'Parking': 'no label', });
lyr_Parkingpoints_5.set('fieldLabels', {'id': 'hidden field', 'Parking': 'no label', });
lyr_Pompier_6.set('fieldLabels', {'Text': 'no label', 'Url': 'no label', });
lyr_Offices_7.set('fieldLabels', {'Zone': 'no label', 'Url': 'no label', });
lyr_YachtingVillage_8.set('fieldLabels', {'Zone': 'no label', 'Url': 'no label', });
lyr_PaintCabin_9.set('fieldLabels', {'Zone': 'no label', });
lyr_Nef_10.set('fieldLabels', {'Zone': 'no label', });
lyr_HardstandingArea_11.set('fieldLabels', {'Zone': 'no label', 'Url': 'no label', });
lyr_Drydock_12.set('fieldLabels', {'Zone': 'inline label - visible with data', 'Url': 'no label', });
lyr_AOTMB92_13.set('fieldLabels', {'Entreprise': 'no label', 'Url': 'no label', 'Logo': 'no label', });
lyr_MB92WorkshopOffices_14.set('fieldLabels', {'Type': 'no label', });
lyr_Stairs_15.set('fieldLabels', {'EntityHand': 'no label', 'Text': 'no label', });
lyr_WasteCollectionPoint_16.set('fieldLabels', {'Indic': 'no label', });
lyr_WasteCollection_17.set('fieldLabels', {'Indic': 'no label', });
lyr_gantry_crane_18.set('fieldLabels', {'id': 'no label', });
lyr_Entertainment_19.set('fieldLabels', {'Indication': 'no label', 'Level': 'no label', 'Service': 'no label', 'Groupe': 'no label', });
lyr_FoodServices_20.set('fieldLabels', {'Indication': 'no label', 'Level': 'no label', 'Service': 'no label', 'Groupe': 'no label', });
lyr_Sanitary_21.set('fieldLabels', {'Indication': 'no label', 'Level': 'no label', 'Service': 'no label', 'Groupe': 'no label', });
lyr_MeetingRoom_22.set('fieldLabels', {'Indication': 'no label', 'Level': 'no label', 'Service': 'no label', 'Groupe': 'no label', });
lyr_MeetingRoom_22.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});