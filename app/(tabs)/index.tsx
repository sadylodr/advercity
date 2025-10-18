import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
// MapView является универсальным и использует Google Maps на Android и Apple Maps на iOS по умолчанию (если не указано иное)
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps'; 

// Координаты Вильнюса (Latitude, Longitude)
// react-native-maps использует формат {latitude, longitude}
const VILNIUS_REGION = {
  latitude: 54.687157,   // Широта
  longitude: 25.279652,  // Долгота
  latitudeDelta: 0.0922, // Зона видимости по широте
  longitudeDelta: 0.0421, // Зона видимости по долготе
};

const MapScreen = () => {

  return (
    <View style={styles.container}>
      {/* PROVIDER_GOOGLE: Принуждает использовать Google Maps на обеих платформах, 
        если вы корректно настроили API Key в app.json. 
        На iOS без этой настройки будет Apple Maps.
      */}
      <MapView
        provider={PROVIDER_GOOGLE} 
        style={styles.map}
        initialRegion={VILNIUS_REGION}
        // Чтобы карта сразу сфокусировалась на Вильнюсе
        region={VILNIUS_REGION} 
        showsUserLocation={true} // Отображение текущего местоположения пользователя
      >
        {/* Опционально: Добавим маркер в центр Вильнюса */}
        <Marker
          coordinate={{
            latitude: VILNIUS_REGION.latitude,
            longitude: VILNIUS_REGION.longitude,
          }}
          title="Вильнюс"
          description="Столица Литвы"
        />
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
});

export default MapScreen;