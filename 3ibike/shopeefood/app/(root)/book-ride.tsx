import { router } from "expo-router";
import { Text, View, Image } from "react-native";
import CustomButton from "@/components/CustomButton";
import RideLayout from "@/components/RideLayout";
import { icons } from "@/constants";
import { useLocationStore, useRideStore, useCurrentRideStore } from "@/store";

const BookRide = () => {
    const { userAddress, destinationAddress } = useLocationStore();
    const { distance, time, price, payment: paymentMethod } = useCurrentRideStore();
    const { addRide } = useRideStore();

    const handleComplete = () => {
        addRide({
            ride_id: Date.now().toString(),
            origin_address: userAddress || "",
            destination_address: destinationAddress || "",
            ride_time: Number(time) || 0,
            fare_price: price || "0",
            payment_status: paymentMethod === "transfer" ? "paid" : "cash",
            driver: { first_name: "Nguyen Van A", last_name: "", car_seats: 2 },
            created_at: new Date().toISOString(),
        });
        router.push("/(root)/(tabs)/home");
    };

    return (
        <RideLayout title="Thông tin chuyến">
            <View className="items-center mt-5">
                <View className="w-24 h-24 rounded-full bg-gray-100 items-center justify-center mb-3">
                    <Image source={require("@/assets/images/shipper.png")} className="w-20 h-20 rounded-full" resizeMode="cover" />
                </View>
                <Text className="text-lg font-JakartaBold">Nguyen Van A</Text>
                <Text className="text-sm text-gray-500">59-A1 123.45 • SH150i</Text>
                <Image source={require("@/assets/images/rating.png")} className="w-40 h-10 mt-1" resizeMode="contain" />
            </View>

            <View className="bg-gray-100 rounded-xl p-4 mt-5">
                <View className="flex-row justify-between py-2 border-b border-gray-200">
                    <Text className="text-gray-500">Quãng đường</Text>
                    <Text className="font-JakartaMedium">{distance || "0"} km</Text>
                </View>
                <View className="flex-row justify-between py-2 border-b border-gray-200">
                    <Text className="text-gray-500">Thời gian</Text>
                    <Text className="font-JakartaMedium">{time || "0"} phút</Text>
                </View>
                <View className="flex-row justify-between py-2 border-b border-gray-200">
                    <Text className="text-gray-500">Tổng tiền</Text>
                    <Text className="font-JakartaBold text-green-600">{Number(price || 0).toLocaleString()}đ</Text>
                </View>
                <View className="flex-row justify-between py-2">
                    <Text className="text-gray-500">Thanh toán</Text>
                    <Text className="font-JakartaMedium text-green-600">
                        {paymentMethod === "transfer" ? "Đã thanh toán" : "Tiền mặt"}
                    </Text>
                </View>
            </View>

            <View className="bg-gray-100 rounded-xl p-4 mt-4">
                <View className="flex-row items-center py-2">
                    <Image source={icons.to} className="w-5 h-5 mr-3" />
                    <Text className="text-md flex-1">{userAddress}</Text>
                </View>
                <View className="flex-row items-center py-2">
                    <Image source={icons.point} className="w-5 h-5 mr-3" />
                    <Text className="text-md flex-1">{destinationAddress}</Text>
                </View>
            </View>

            <CustomButton title="Hoàn thành" onPress={handleComplete} className="mt-5 mb-10" />
        </RideLayout>
    );
};

export default BookRide;