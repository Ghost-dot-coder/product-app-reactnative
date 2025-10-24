import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';

export default function CartPage() {
    return (
        <SafeAreaView className="flex-1 bg-white">
            {/* Header */}
            <View className="flex-row items-center px-5 py-3 border-b border-gray-200">
                <TouchableOpacity onPress={() => router.back()} className="p-2">
                    <ChevronLeft size={24} color="#121212" />
                </TouchableOpacity>
                <Text className="text-lg font-bold text-neutral-800 ml-4">My Cart</Text>
            </View>

            {/* Empty Cart */}
            <View className="flex-1 items-center justify-center px-10">
                <View className="bg-gray-100 rounded-xl p-10 items-center border border-gray-300">
                    <Text className="font-bold text-lg text-neutral-900">Cart is empty</Text>
                    <Text className="text-sm text-gray-700 mt-2 text-center">
                        Add products to your cart to see them here.
                    </Text>
                </View>
            </View>

        </SafeAreaView>
    );
}
