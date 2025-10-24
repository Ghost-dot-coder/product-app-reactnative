import React from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { Home, Grid3x3, ShoppingCart, CreditCard, User } from 'lucide-react-native';
import { useRouter } from "expo-router";

// --- Props definition
interface BottomBarProps {
    activeTab?: string;
    price?: number;
    onAddToCart?: () => void;
    onTabChange?: (tab: string) => void;
}

// --- Tab List
const TAB_LIST = [
    { key: 'home', label: 'Home', icon: Home, route: '/pages/home' },         // dummy (NOT implemented)
    { key: 'orders', label: 'Orders', icon: Grid3x3, route: '/' },            // index.tsx (orders) — implemented!
    { key: 'cart', label: 'Cart', icon: ShoppingCart, route: '/pages/cart' }, // cart.tsx — implemented!
    { key: 'wishlist', label: 'Wishlist', icon: CreditCard, route: '/pages/wishlist' }, // dummy
    { key: 'account', label: 'Account', icon: User, route: '/pages/account' } // dummy
];

// --- Implemented/real navigation paths
const VALID_ROUTES = ['/', '/pages/cart'];

const BottomBar: React.FC<BottomBarProps> = ({
                                                 activeTab = 'orders',
                                                 price,
                                                 onAddToCart,
                                                 onTabChange
                                             }) => {
    const router = useRouter();
    const handleAddToCart = () => {
        Alert.alert(
            'Success!',
            'Product successfully added to cart',
            [
                {
                    text: 'OK',
                    onPress: () => console.log('OK Pressed')
                }
            ]
        );
    };

    return (
        <View style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: '#fff',
            borderTopWidth: 1,
            borderColor: '#e5e7eb'
        }}>
            {/* Add to Cart & Price section (product page only) */}
            {(price !== undefined && onAddToCart) && (
                <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12 }}>
                    <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#111827', marginRight: 16 }}>
                        AED {price}
                    </Text>
                    <TouchableOpacity
                        style={{
                            flex: 1,
                            backgroundColor: '#4A90E2',
                            borderRadius: 8,
                            paddingVertical: 12
                        }}
                        onPress={handleAddToCart}
                    >
                        <Text style={{ color: '#fff', textAlign: 'center', fontWeight: 'bold', fontSize: 16 }}>
                            Add to Cart
                        </Text>
                    </TouchableOpacity>
                </View>
            )}

            {/* Bottom Navigation tabs */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-around', borderTopWidth: 1, borderColor: '#e5e7eb', paddingVertical: 8 }}>
                {TAB_LIST.map(tab => {
                    const IconComponent = tab.icon;
                    const isActive = activeTab === tab.key;

                    return (
                        <TouchableOpacity
                            key={tab.key}
                            style={{ alignItems: 'center', paddingVertical: 8, paddingHorizontal: 16 }}
                            onPress={() => {
                                if (onTabChange) onTabChange(tab.key);

                                if (VALID_ROUTES.includes(tab.route)) {
                                    router.push(tab.route as any); // safe: we know our real routes
                                } else {
                                    Alert.alert('Coming Soon', 'This screen is not implemented yet.');
                                }
                            }}
                        >
                            <IconComponent size={24} color={isActive ? "#4A90E2" : "#666"} />
                            <Text style={{
                                fontSize: 12,
                                marginTop: 4,
                                color: isActive ? "#4A90E2" : "#666",
                                fontWeight: isActive ? 'bold' : 'normal'
                            }}>
                                {tab.label}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );
};

export default BottomBar;
