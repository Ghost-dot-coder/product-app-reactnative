// components/RelatedProducts.tsx

import React from 'react';
import { View, Text, Image, TouchableOpacity, FlatList } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface Product {
  id: number;
  name: string;
  price: number;
  discount: string;
  image: any;
}

interface RelatedProductsProps {
  products: Product[];
  onProductPress?: (productId: number) => void;
}

export const RelatedProducts: React.FC<RelatedProductsProps> = ({ 
  products,
  onProductPress 
}) => {
  return (
    <View className="shadow rounded-xl overflow-hidden p-4 mb-32">
      {/* Gradient Background */}
      <LinearGradient
        colors={['#ffffff', '#dbeafe']}
        locations={[0, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          borderRadius: 12,
        }}
      />

      <View className="flex-row items-center justify-between mb-3">
        <Text className="text-base font-bold text-gray-900">Related Products</Text>
        <ChevronRight size={20} color="#666" />
      </View>

      <FlatList
        data={products}
        horizontal
        nestedScrollEnabled={true}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingRight: 20 }}
        ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View className="bg-white border border-gray-200 rounded-lg p-3 w-36 relative">
            <View className="absolute top-2 right-2 bg-blue-500 rounded px-1.5 py-0.5 z-10">
              <Text className="text-white text-xs font-bold">{item.discount}</Text>
            </View>
            <Image
              source={item.image}
              className="w-full h-24 mb-2"
              resizeMode="contain"
            />
            <Text className="text-xs font-medium text-gray-900 mb-1" numberOfLines={2}>
              {item.name}
            </Text>
            <Text className="text-sm font-bold text-gray-900 mb-2">
              AED {item.price}
            </Text>
            <TouchableOpacity 
              className="bg-blue-500 rounded-md py-2"
              onPress={() => onProductPress?.(item.id)}
            >
              <Text className="text-white text-xs text-center font-semibold">
                Select Option
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};