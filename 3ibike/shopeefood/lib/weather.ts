// lib/weather.ts

interface WeatherData {
    weatherCode: number; // 0: Nắng, 1: Mưa nhẹ, 2: Mưa to
    description: string;
}

export async function fetchWeatherByCoords(
    lat: number,
    lon: number
): Promise<WeatherData | null> {
    try {
        // Open-Meteo API không cần API key và hoàn toàn miễn phí
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=precipitation_probability`;
        const response = await fetch(url);
        const data = await response.json();

        const currentWeather = data.current_weather;

        // Lấy xác suất mưa trong giờ hiện tại
        const currentHour = new Date().getHours();
        const rainProbability = data.hourly?.precipitation_probability?.[currentHour] || 0;

        // Luật mờ đơn giản để phân loại thời tiết
        let weatherCode = 0;
        let description = "Nắng";

        if (rainProbability > 60) {
            weatherCode = 2;
            description = "Mưa to";
        } else if (rainProbability > 20) {
            weatherCode = 1;
            description = "Mưa nhẹ";
        }

        return { weatherCode, description };
    } catch (error) {
        console.error("Lỗi lấy dữ liệu thời tiết:", error);
        return null;
    }
}