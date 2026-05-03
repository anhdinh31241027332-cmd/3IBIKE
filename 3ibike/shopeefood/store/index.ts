import { create } from "zustand";
import { DriverStore, LocationStore, MarkerData } from "@/types/type";

export const useLocationStore = create<LocationStore>((set) => ({
    userLatitude: null,
    userLongitude: null,
    userAddress: null,
    destinationLatitude: null,
    destinationLongitude: null,
    destinationAddress: null,
    setUserLocation: ({ latitude, longitude, address }: { latitude: number; longitude: number; address: string }) => {
        set(() => ({ userLatitude: latitude, userLongitude: longitude, userAddress: address }));
        const { selectedDriver, clearSelectedDriver } = useDriverStore.getState();
        if (selectedDriver) clearSelectedDriver();
    },
    setDestinationLocation: ({ latitude, longitude, address }: { latitude: number; longitude: number; address: string }) => {
        set(() => ({ destinationLatitude: latitude, destinationLongitude: longitude, destinationAddress: address }));
        const { selectedDriver, clearSelectedDriver } = useDriverStore.getState();
        if (selectedDriver) clearSelectedDriver();
    },
}));

export const useDriverStore = create<DriverStore>((set) => ({
    drivers: [] as MarkerData[],
    selectedDriver: null,
    setSelectedDriver: (driverId: number) => set(() => ({ selectedDriver: driverId })),
    setDrivers: (drivers: MarkerData[]) => set(() => ({ drivers })),
    clearSelectedDriver: () => set(() => ({ selectedDriver: null })),
}));

export const useRideStore = create<{
    rides: any[];
    addRide: (ride: any) => void;
}>((set) => ({
    rides: [],
    addRide: (ride) => set((state) => ({ rides: [ride, ...state.rides] })),
}));

export const useCurrentRideStore = create<{
    distance: string;
    time: string;
    price: string;
    payment: string;
    setCurrentRide: (data: { distance: string; time: string; price: string; payment: string }) => void;
}>((set) => ({
    distance: "0",
    time: "0",
    price: "0",
    payment: "cash",
    setCurrentRide: (data) => set(data),
}));