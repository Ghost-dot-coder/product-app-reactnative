// ProductDetailsScreen.tsx (Refactored)

import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Alert } from 'react-native';
import {
    View,
    Text,
    Image,
    ScrollView,
    TouchableOpacity,
    StatusBar,
} from 'react-native';
import {
    Heart,
    Plus,
    Minus,
    MessageCircle,
    FileText,
    Camera,
    ChevronRight,
    ChevronDown,
} from 'lucide-react-native';

// Import new components
import { TopBar } from './components/TopBar';
import { RelatedProducts } from './components/RelatedProducts';

export default function ProductDetailsScreen() {
    const [quantity, setQuantity] = useState(1);
    const [selectedUnit, setSelectedUnit] = useState('Per Carton');
    const [isLiked, setIsLiked] = useState(false);
    const [productDetailsExpanded, setProductDetailsExpanded] = useState(false);

    const relatedProducts = [
        {
            id: 1,
            name: 'Cucina Chicken Burger 100 gm',
            price: 115,
            discount: '30% OFF',
            image: require('../assets/images/product1.png'),
        },
        {
            id: 2,
            name: 'Pomona Liberty Premium Tea 2 x 5...',
            price: 115,
            discount: '30% OFF',
            image: require('../assets/images/product2.jpg'),
        },
        {
            id: 4,
            name: 'Pomona Liberty Premium Tea 2 x 5...',
            price: 115,
            discount: '30% OFF',
            image: require('../assets/images/product2.jpg'),
        },
        {
            id: 5,
            name: 'Pomona Liberty Premium Tea 2 x 5...',
            price: 115,
            discount: '30% OFF',
            image: require('../assets/images/product2.jpg'),
        }
    ];

    const incrementQuantity = () => setQuantity(quantity + 1);
    const decrementQuantity = () => {
        if (quantity > 1) setQuantity(quantity - 1);
    };


    const handleBackPress = () => {
        console.log('Back pressed');
        // Add your back navigation logic
    };

    const handleSearchPress = () => {
        console.log('Search pressed');
        // Add your search logic
    };

    const handleProductPress = (productId: number) => {
        console.log('Product pressed:', productId);
        // Add navigation to product details
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: 'transparent' }} edges={['bottom']}>
            <StatusBar barStyle="dark-content" />

            {/* Top Bar Component */}
            <TopBar
                onBackPress={handleBackPress}
                onSearchPress={handleSearchPress}
            />

            <ScrollView
                className="flex-1"
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingTop: 80 }}
            >
                {/* Scrollable Gradient Background */}
                <LinearGradient
                    colors={['#aac6f6', '#d2e4f8', '#ffffff']}
                    locations={[0, 0.15, 0.50]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 0, y: 1 }}
                    style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 1000 }}
                />

                {/* Product Image */}
                <View className="items-center py-6 px-4 relative">
                    <View className="items-center w-full bg-white mt-3 rounded-xl shadow-2xl relative">
                        <Image
                            source={require('../assets/images/french-fries.png')}
                            className="w-full"
                            resizeMode="contain"
                        />
                        {/* Discount Badge */}
                        <View className="absolute top-4 right-4 bg-blue-500 rounded px-2 py-1">
                            <Text className="text-white text-xs font-bold">30%</Text>
                            <Text className="text-white text-xs font-bold">OFF</Text>
                        </View>

                        {/* Heart Icon - Below Discount Badge */}
                        <TouchableOpacity
                            onPress={() => setIsLiked(!isLiked)}
                            className="absolute top-16 right-4 p-2"
                        >
                            <Heart
                                size={20}
                                color={isLiked ? "#FF6B6B" : "#666"}
                                fill={isLiked ? "#FF6B6B" : "transparent"}
                            />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Product Info */}
                <View className="px-4 py-4">
                    {/* Product Name */}
                    <Text className="text-xl font-bold text-gray-900">
                        Cucina French Frie
                    </Text>
                    <Text className="text-sm text-gray-400 mb-1">1 pack</Text>

                    {/* Price Section */}
                    <View className="flex-row items-center justify-between mb-4">
                        <View>
                            <Text className="text-2xl font-bold text-gray-900">AED 115</Text>
                            <Text className="text-sm text-gray-500">Pcs / Carton</Text>
                        </View>

                        {/* Quantity Selector */}
                        <View className="flex-row items-center border border-blue-400 rounded-lg">
                            <TouchableOpacity onPress={decrementQuantity} className="px-3 py-2">
                                <Minus size={16} color="#4A90E2" />
                            </TouchableOpacity>
                            <Text className="px-4 text-blue-400 text-base font-semibold">{quantity}</Text>
                            <TouchableOpacity onPress={incrementQuantity} className="px-3 py-2">
                                <Plus size={16} color="#4A90E2" />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Unit Selector */}
                    <TouchableOpacity className="flex-row items-center justify-between bg-white shadow-md rounded-lg px-4 py-3 mb-4 w-1/2">
                        <Text className="text-sm text-gray-700 font-medium">{selectedUnit}</Text>
                        <ChevronDown size={20} color="#666" />
                    </TouchableOpacity>

                    {/* Chat with us */}
                    <TouchableOpacity className="flex-row items-center justify-between bg-green-50 shadow rounded-lg px-4 py-3 mb-3">
                        <View className="flex-row items-center">
                            <View className="bg-green-500 rounded-full p-1.5 mr-3">
                                <MessageCircle size={16} color="#fff" />
                            </View>
                            <Text className="text-sm font-medium text-gray-900">Chat with us</Text>
                        </View>
                        <ChevronRight size={20} color="#666" />
                    </TouchableOpacity>

                    {/* Product Details */}
                    <View className="bg-white shadow-md rounded-xl mb-3 overflow-hidden">
                        <TouchableOpacity
                            className="flex-row items-center justify-between p-4"
                            onPress={() => setProductDetailsExpanded(!productDetailsExpanded)}
                            style={{
                                shadowColor: '#000',
                                shadowOffset: { width: 0, height: 2 },
                                shadowOpacity: 0.08,
                                shadowRadius: 4,
                                elevation: 3,
                            }}
                        >
                            <View className="flex-row items-center flex-1">
                                <FileText size={18} color="#4A90E2" />
                                <View className="ml-3 flex-1">
                                    <Text className="text-sm font-medium text-gray-900">Product Details</Text>
                                    <Text className="text-xs text-gray-500">View Full Details & Contents</Text>
                                </View>
                            </View>
                            <ChevronDown
                                size={20}
                                color="#666"
                                style={{
                                    transform: [{ rotate: productDetailsExpanded ? '180deg' : '0deg' }]
                                }}
                            />
                        </TouchableOpacity>

                        {/* Expanded Content */}
                        {productDetailsExpanded && (
                            <View className="px-4 pb-4 pt-2 border-t border-gray-100">
                                <Text className="text-sm text-gray-700 mb-2 font-semibold">Product Information:</Text>
                                <Text className="text-xs text-gray-600 mb-2">
                                    • Weight: 1 kg per pack
                                </Text>
                                <Text className="text-xs text-gray-600 mb-2">
                                    • Storage: Keep frozen at -18°C or below
                                </Text>
                                <Text className="text-xs text-gray-600 mb-2">
                                    • Shelf Life: 6 months from manufacturing date
                                </Text>
                                <Text className="text-xs text-gray-600 mb-2">
                                    • Ingredients: Potatoes, Vegetable Oil, Salt
                                </Text>
                                <Text className="text-xs text-gray-600 mb-2">
                                    • Cooking Instructions: Deep fry at 180°C for 3-4 minutes
                                </Text>
                                <Text className="text-xs text-gray-600">
                                    • Allergen Information: May contain traces of gluten
                                </Text>
                            </View>
                        )}
                    </View>

                    {/* Know your Product */}
                    <TouchableOpacity
                        className="flex-row items-center justify-between bg-white shadow-md rounded-xl p-4 mb-4"
                        style={{
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: 2 },
                            shadowOpacity: 0.08,
                            shadowRadius: 4,
                            elevation: 3,
                        }}
                    >
                        <View className="flex-row items-center flex-1">
                            <Camera size={18} color="#4A90E2" />
                            <View className="ml-3 flex-1">
                                <Text className="text-sm font-medium text-gray-900">Know your Product</Text>
                                <Text className="text-xs text-gray-500">Description</Text>
                            </View>
                        </View>
                        <ChevronDown size={20} color="#666" />
                    </TouchableOpacity>

                    {/* Related Products Component */}
                    <RelatedProducts
                        products={relatedProducts}
                        onProductPress={handleProductPress}
                    />

                </View>
            </ScrollView>

        </SafeAreaView>
    );
}