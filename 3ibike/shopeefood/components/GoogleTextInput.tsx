import { View, Image, TextInput, FlatList, Text, TouchableOpacity } from "react-native";
import { useState } from "react";
import { icons } from "@/constants";

const geoapifyApiKey = process.env.EXPO_PUBLIC_GEOAPIFY_API_KEY;

const GoogleTextInput = ({
                             icon,
                             initialLocation,
                             containerStyle,
                             textInputBackgroundColor,
                             handlePress,
                         }: any) => {
    const [query, setQuery] = useState("");
    const [suggestions, setSuggestions] = useState<any[]>([]);

    const searchPlaces = async (text: string) => {
        setQuery(text);
        if (text.length < 2) {
            setSuggestions([]);
            return;
        }

        try {
            const res = await fetch(
                `https://api.geoapify.com/v1/geocode/autocomplete?text=${encodeURIComponent(text)}&apiKey=${geoapifyApiKey}&limit=5`
            );
            const data = await res.json();
            setSuggestions(data.features || []);
        } catch (error) {
            console.error(error);
        }
    };

    const selectPlace = (item: any) => {
        const { lat, lon } = item.properties;
        const address = item.properties.formatted;
        setQuery(address);
        setSuggestions([]);
        handlePress({
            latitude: lat,
            longitude: lon,
            address: address,
        });
    };

    return (
        <View className={`relative z-50 ${containerStyle}`}>
            <View className="flex flex-row items-center bg-white rounded-full px-4 shadow-md shadow-neutral-300">
                <Image source={icon || icons.search} className="w-6 h-6 mr-3" resizeMode="contain" />
                <TextInput
                    placeholder={initialLocation || "Bạn muốn đi đâu?"}
                    placeholderTextColor="gray"
                    value={query}
                    onChangeText={searchPlaces}
                    style={{
                        backgroundColor: textInputBackgroundColor || "transparent",
                        fontSize: 16,
                        fontWeight: "600",
                        flex: 1,
                        paddingVertical: 15,
                    }}
                />
            </View>
            {suggestions.length > 0 && (
                <View className="bg-white rounded-xl mt-1 shadow-md absolute top-full left-0 right-0 max-h-60">
                    <FlatList
                        data={suggestions}
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={({ item }: { item: any }) => (
                            <TouchableOpacity
                                className="p-4 border-b border-gray-100"
                                onPress={() => selectPlace(item)}
                            >
                                <Text className="text-md">{item.properties.formatted}</Text>
                                <Text className="text-xs text-gray-400 mt-1">
                                    {item.properties.country}
                                </Text>
                            </TouchableOpacity>
                        )}
                    />
                </View>
            )}
        </View>
    );
};

export default GoogleTextInput;