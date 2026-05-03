import { router } from "expo-router";
import { Text, View, Image } from "react-native";
import CustomButton from "@/components/CustomButton";
import RideLayout from "@/components/RideLayout";
import { icons } from "@/constants";
import { useLocationStore, useCurrentRideStore } from "@/store";
import { generateQRCode } from "@/lib/payment";

const ConfirmRide = () => {
    const { userAddress, destinationAddress } = useLocationStore();
    const { distance, time, price, payment: paymentMethod } = useCurrentRideStore();
    const finalPrice = Number(price);

    return (
        <RideLayout title="Xác nhận chuyến">
            <View className="flex flex-col w-full items-center justify-center mt-5">
                <View className="w-24 h-24 rounded-full bg-gray-100 items-center justify-center mb-3">
                    <Image source={require("@/assets/images/shipper.png")} className="w-20 h-20 rounded-full" resizeMode="cover" />
                </View>
                <Text className="text-lg font-JakartaBold">Nguyen Van A</Text>
                <Text className="text-sm text-gray-500 mt-1">59-A1 123.45 • SH150i</Text>
                <Image source={require("@/assets/images/rating.png")} className="w-40 h-20 mt-1" resizeMode="contain" />
            </View>

            <View className="flex flex-col w-full mt-5 p-4 bg-gray-100 rounded-xl">
                <View className="flex flex-row items-center py-2">
                    <Image source={icons.to} className="w-5 h-5 mr-3" />
                    <Text className="text-md flex-1">{userAddress}</Text>
                </View>
                <View className="flex flex-row items-center py-2">
                    <Image source={icons.point} className="w-5 h-5 mr-3" />
                    <Text className="text-md flex-1">{destinationAddress}</Text>
                </View>
            </View>

            {paymentMethod === "transfer" && (
                <View className="items-center mt-5">
                    <Text className="text-base font-JakartaSemiBold mb-2">Quét mã QR để thanh toán</Text>
                    <Text className="text-2xl font-JakartaBold text-green-600 mb-3">{finalPrice.toLocaleString()}đ</Text>
                    <Image
                        source={{ uri: generateQRCode(finalPrice, "Thanh toan 3IBike") }}
                        className="w-48 h-48"
                        resizeMode="contain"
                    />
                    <Text className="text-sm text-gray-500 mt-2">MB Bank • 0393167129 • LUONG NGOC THUAN</Text>
                </View>
            )}

            <CustomButton
                title="Xác nhận chuyến"
                onPress={() => router.push("/(root)/book-ride")}
                className="mt-5 mb-10"
            />
        </RideLayout>
    );
};

export default ConfirmRide;