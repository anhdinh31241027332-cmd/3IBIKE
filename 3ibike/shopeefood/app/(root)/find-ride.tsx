import { router } from "expo-router";
import { Text, View, Image, TouchableOpacity, TextInput } from "react-native";
import { useEffect, useState } from "react";
import CustomButton from "@/components/CustomButton";
import GoogleTextInput from "@/components/GoogleTextInput";
import RideLayout from "@/components/RideLayout";
import { icons } from "@/constants";
import { useLocationStore, useCurrentRideStore } from "@/store";
import { fuzzyPrice } from "@/lib/fuzzy";
import { getRouteData } from "@/lib/routing";
import { fetchWeatherByCoords } from "@/lib/weather";

const BIKE_OPTIONS = [
    { id: "eco", name: "3IBike", icon: require("@/assets/icons/3ibikeeco.png"), multiplier: 1, time: "8-12 phút" },
    { id: "plus", name: "3IBike Plus", icon: require("@/assets/icons/3ibikeplus.png"), multiplier: 1.3, time: "5-8 phút" },
];

const VOUCHERS: Record<string, number> = { BIKE50: 0.5, BIKE20: 0.2, FREESHIP: 1 };

const FindRide = () => {
    const { userAddress, userLatitude, userLongitude, destinationAddress, destinationLatitude, destinationLongitude, setDestinationLocation, setUserLocation } = useLocationStore();
    const { setCurrentRide } = useCurrentRideStore();

    const [route, setRoute] = useState({ distance: 0, time: 0, basePrice: 0, reason: "" });
    const [weather, setWeather] = useState("Đang tải...");
    const [bike, setBike] = useState("eco");
    const [voucher, setVoucher] = useState("");
    const [discount, setDiscount] = useState(0);
    const [paymentMethod, setPaymentMethod] = useState("cash");

    useEffect(() => {
        if (!userLatitude || !userLongitude || !destinationLatitude || !destinationLongitude) return;
        getRouteData(userLatitude, userLongitude, destinationLatitude, destinationLongitude).then((data) => {
            if (!data) return;
            fetchWeatherByCoords(userLatitude, userLongitude).then((w) => {
                const weatherCode = w?.weatherCode || 0;
                setWeather(w?.description || "Nắng");
                const result = fuzzyPrice(data.distance, new Date().getHours(), weatherCode, 5);
                setRoute({ distance: data.distance, time: data.time, basePrice: result.price, reason: result.reason });
            });
        });
    }, [userLatitude, userLongitude, destinationLatitude, destinationLongitude]);

    const applyVoucher = () => setDiscount(VOUCHERS[voucher.toUpperCase()] || 0);

    const multiplier = BIKE_OPTIONS.find((b) => b.id === bike)?.multiplier || 1;
    const finalPrice = Math.round(route.basePrice * multiplier * (1 - discount));
    const originalPrice = Math.round(route.basePrice * multiplier);

    return (
        <RideLayout title="Chọn xe">
            <View className="my-3">
                <Text className="text-base font-JakartaMedium mb-1 text-gray-500">Điểm đón</Text>
                <GoogleTextInput icon={icons.target} initialLocation={userAddress!} containerStyle="bg-neutral-100" textInputBackgroundColor="#f5f5f5" handlePress={setUserLocation} />
            </View>
            <View className="my-3">
                <Text className="text-base font-JakartaMedium mb-1 text-gray-500">Điểm đến</Text>
                <GoogleTextInput icon={icons.map} initialLocation={destinationAddress!} containerStyle="bg-neutral-100" textInputBackgroundColor="transparent" handlePress={setDestinationLocation} />
            </View>

            {route.distance > 0 && (
                <>
                    <View className="flex-row justify-between py-3 border-b border-gray-200"><Text className="text-sm text-gray-500">Quãng đường</Text><Text className="text-sm font-JakartaMedium">{route.distance} km</Text></View>
                    <View className="flex-row justify-between py-3 border-b border-gray-200"><Text className="text-sm text-gray-500">Thời gian</Text><Text className="text-sm font-JakartaMedium">{route.time} phút</Text></View>
                    <View className="flex-row justify-between py-3 border-b border-gray-200"><Text className="text-sm text-gray-500">Thời tiết</Text><Text className="text-sm font-JakartaMedium">{weather}</Text></View>

                    <Text className="text-base font-JakartaSemiBold mt-5 mb-3">Loại xe</Text>
                    {BIKE_OPTIONS.map((item) => (
                        <TouchableOpacity key={item.id} onPress={() => setBike(item.id)} className={`flex-row items-center justify-between px-4 py-4 rounded-xl mb-2 border ${bike === item.id ? "border-black bg-gray-100" : "border-gray-300"}`}>
                            <View className="flex-row items-center">
                                <Image source={item.icon} className="w-10 h-10 mr-3" resizeMode="contain" />
                                <View><Text className="font-JakartaMedium text-base">{item.name}</Text><Text className="text-sm text-gray-500">{item.time}</Text></View>
                            </View>
                            <Text className="font-JakartaBold text-base">{Math.round(route.basePrice * item.multiplier * (1 - discount)).toLocaleString()}đ</Text>
                        </TouchableOpacity>
                    ))}

                    <View className="mt-4">
                        <Text className="text-base font-JakartaSemiBold mb-2">Voucher</Text>
                        <View className="flex-row items-center">
                            <TextInput placeholder="Nhập mã voucher" value={voucher} onChangeText={setVoucher} className="flex-1 bg-gray-100 rounded-lg px-4 py-3 text-base border border-gray-300 mr-2" autoCapitalize="characters" />
                            <TouchableOpacity onPress={applyVoucher} className="bg-black rounded-lg px-5 py-3"><Text className="text-white font-JakartaMedium">Áp dụng</Text></TouchableOpacity>
                        </View>
                        {discount > 0 && <Text className="text-green-600 text-sm mt-2 ml-1">Đã giảm {discount * 100}%</Text>}
                    </View>

                    <View className="mt-4">
                        <Text className="text-base font-JakartaSemiBold mb-2">Thanh toán</Text>
                        <TouchableOpacity onPress={() => setPaymentMethod("cash")} className={`flex-row items-center justify-between px-4 py-4 rounded-xl mb-2 border ${paymentMethod === "cash" ? "border-black bg-gray-100" : "border-gray-300"}`}>
                            <View className="flex-row items-center">
                                <Text className="text-2xl mr-3"></Text>
                                <View><Text className="font-JakartaMedium text-base">Tiền mặt</Text><Text className="text-sm text-gray-500">Thanh toán khi đến nơi</Text></View>
                            </View>
                            {paymentMethod === "cash" && <Text className="text-green-600 font-bold">✓</Text>}
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => setPaymentMethod("transfer")} className={`flex-row items-center justify-between px-4 py-4 rounded-xl mb-2 border ${paymentMethod === "transfer" ? "border-black bg-gray-100" : "border-gray-300"}`}>
                            <View className="flex-row items-center">
                                <Text className="text-2xl mr-3"></Text>
                                <View><Text className="font-JakartaMedium text-base">Ví điện tử</Text><Text className="text-sm text-gray-500">Visa, MasterCard, Payoo</Text></View>
                            </View>
                            {paymentMethod === "transfer" && <Text className="text-green-600 font-bold">✓</Text>}
                        </TouchableOpacity>
                    </View>

                    <View className="border-t border-gray-200 mt-5 pt-4">
                        <View className="flex-row justify-between items-center"><Text className="text-base font-JakartaMedium">Tạm tính</Text><Text className="text-base font-JakartaMedium">{originalPrice.toLocaleString()}đ</Text></View>
                        {discount > 0 && <View className="flex-row justify-between items-center mt-2"><Text className="text-base text-green-600">Giảm giá</Text><Text className="text-base text-green-600">-{Math.round(originalPrice * discount).toLocaleString()}đ</Text></View>}
                        <View className="flex-row justify-between items-center mt-3 pt-3 border-t border-gray-300"><Text className="text-lg font-JakartaBold">Tổng cộng</Text><Text className="text-lg font-JakartaBold">{finalPrice.toLocaleString()}đ</Text></View>
                    </View>
                </>
            )}

            <CustomButton
                title="Đặt xe"
                onPress={() => {
                    setCurrentRide({
                        distance: route.distance.toString(),
                        time: route.time.toString(),
                        price: finalPrice.toString(),
                        payment: paymentMethod,
                    });
                    router.push("/(root)/confirm-ride");
                }}
                className="mt-5 mb-10"
            />
        </RideLayout>
    );
};

export default FindRide;
