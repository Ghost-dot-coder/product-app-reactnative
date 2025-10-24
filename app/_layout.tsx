import { Stack, usePathname } from "expo-router";
import './globals.css'
import { SafeAreaProvider } from 'react-native-safe-area-context';
import BottomBar from "./components/BottomBar";

export default function Layout() {
    const pathname = usePathname();

    // Map pathname to tab key
    let activeTab = 'orders';
    if (pathname === '/pages/cart') activeTab = 'cart';
    else if (pathname === '/pages/wishlist') activeTab = 'wishlist';
    else if (pathname === '/pages/account') activeTab = 'account';
    else if (pathname === '/pages/home') activeTab = 'home';

    // Show Add to Cart button only on orders (index)
    const isOrders = pathname === '/';

    return (
        <SafeAreaProvider>
            <Stack
                screenOptions={{
                    headerShown: false,
                }}
            />
            <BottomBar
                activeTab={activeTab}
                price={isOrders ? 115 : undefined}
                onAddToCart={isOrders ? () => {/* handler */} : undefined}
            />
        </SafeAreaProvider>
    );
}
