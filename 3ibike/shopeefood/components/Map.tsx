import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";
import MapView, { Marker, Polyline, PROVIDER_DEFAULT } from "react-native-maps";
import { useLocationStore, useDriverStore } from "@/store";
import { icons } from "@/constants";
import { getRouteData } from "@/lib/routing";

const Map = () => {
    const {
        userLatitude,
        userLongitude,
        destinationLatitude,
        destinationLongitude,
    } = useLocationStore();
    const { selectedDriver } = useDriverStore();

    const [routeCoords, setRouteCoords] = useState([]);

    useEffect(() => {
        if (userLatitude && userLongitude && destinationLatitude && destinationLongitude) {
            getRouteData(userLatitude, userLongitude, destinationLatitude, destinationLongitude)
                .then((data) => {
                    if (data && data.coordinates) {
                        const coords = data.coordinates.map(([lat, lng]) => ({
                            latitude: lat,
                            longitude: lng,
                        }));
                        setRouteCoords(coords);
                    }
                })
                .catch(() => {});
        }
    }, [userLatitude, userLongitude, destinationLatitude, destinationLongitude]);

    if (!userLatitude || !userLongitude) {
        return (
            <View className="flex-1 items-center justify-center">
                <Text>Đang lấy vị trí...</Text>
            </View>
        );
    }

    return (
        <MapView
            provider={PROVIDER_DEFAULT}
            style={{ width: "100%", height: "100%" }}
            initialRegion={{
                latitude: userLatitude,
                longitude: userLongitude,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
            }}
            showsUserLocation={true}
            followsUserLocation={true}
            userInterfaceStyle="light"
        >
            <Marker
                coordinate={{
                    latitude: userLatitude,
                    longitude: userLongitude,
                }}
                title="Bạn đang ở đây"
                image={icons.marker}
            />
            {destinationLatitude && destinationLongitude && (
                <Marker
                    coordinate={{
                        latitude: destinationLatitude,
                        longitude: destinationLongitude,
                    }}
                    title="Điểm đến"
                    image={icons.pin}
                />
            )}
            {routeCoords.length > 0 && (
                <Polyline
                    coordinates={routeCoords}
                    strokeColor="#0286FF"
                    strokeWidth={4}
                />
            )}
        </MapView>
    );
};

export default Map;