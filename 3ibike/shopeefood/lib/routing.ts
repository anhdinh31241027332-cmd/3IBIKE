export async function getRouteData(
    lat1: number, lng1: number,
    lat2: number, lng2: number
): Promise<{
    distance: number;
    time: number;
    coordinates: [number, number][];
} | null> {
    try {
        const url = `https://router.project-osrm.org/route/v1/bike/${lng1},${lat1};${lng2},${lat2}?overview=full&geometries=geojson`;
        const res = await fetch(url);
        const data = await res.json();

        if (data.code !== "Ok") return null;

        const route = data.routes[0];
        return {
            distance: Math.round((route.distance / 1000) * 10) / 10,
            time: Math.round(route.duration / 60),
            coordinates: route.geometry.coordinates.map((c: number[]) => [c[1], c[0]]),
        };
    } catch (error) {
        console.error("OSRM Error:", error);
        return null;
    }
}