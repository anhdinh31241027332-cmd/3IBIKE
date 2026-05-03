function getTimeContext(hour: number) {
    // Mô phỏng trimf của Python: early_morning, morning_peak, normal_hours, evening_peak, night_hours
    return {
        morningPeak: Math.max(0, 1 - Math.abs(hour - 8) / 2),   // Đỉnh điểm lúc 8h sáng
        eveningPeak: Math.max(0, 1 - Math.abs(hour - 18) / 2),  // Đỉnh điểm lúc 18h tối
        normal: Math.max(0, 1 - Math.abs(hour - 13) / 4),      // Giờ hành chính
        night: Math.max(0, 1 - Math.abs(hour - 22) / 2),       // Đêm khuya
    };
}

export function fuzzyPrice(
    distance: number,
    hour: number,
    weatherCode: number, // 0: Good, 1: Drizzle, 2: Heavy Rain
    availableBikes: number
): { price: number; reason: string } {
    
    const timeCtx = getTimeContext(hour);
    const isHighTraffic = timeCtx.morningPeak > 0.5 || timeCtx.eveningPeak > 0.5;
    const isNormalTime = timeCtx.normal > 0.5;

    const distNear = Math.max(0, 1 - distance / 5);
    const distLong = Math.min(1, Math.max(0, (distance - 10) / 10));

    let finalPrice = 15000; // Giá tối thiểu
    let reason = "Giá cơ bản";
    
    // Rule: ride_dist['long'] -> cost['high']
    if (distLong > 0.5) {
        finalPrice = 50000 + (distance * 5000); // Giá cho đường dài
        reason = "Quãng đường dài";
    }
    
    // Rule: ride_dist['short'] & traffic['high'] -> cost['medium']
    else if (distNear > 0.5 && isHighTraffic) {
        finalPrice = 30000;
        reason = "Đường ngắn, cao điểm";
    }

    // Rule: weather_in['bad'] (Mua to) -> Tăng giá
    if (weatherCode === 2) {
        finalPrice *= 1.5;
        reason += " + Mưa lớn";
    } else if (weatherCode === 1) {
        finalPrice *= 1.2;
        reason += " + Mưa nhẹ";
    }

    // Rule: demand['high'] (Nhu cầu cao khi ít xe)
    if (availableBikes < 5) {
        finalPrice += 10000;
        reason += " + Hiếm xe";
    }

    return { 
        price: Math.round(finalPrice), 
        reason: reason 
    };
}