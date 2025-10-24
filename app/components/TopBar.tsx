// components/TopBar.tsx

import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { ChevronLeft, Search } from 'lucide-react-native';

interface TopBarProps {
    onBackPress?: () => void;
    onSearchPress?: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
                                                  onBackPress,
                                                  onSearchPress
                                              }) => {
    return (
        <View style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10 }}>
            <View className="shadow flex-row items-center justify-between px-4 py-3 bg-white rounded-b-2xl pt-16">
                <TouchableOpacity className="p-1" onPress={onBackPress}>
                    <ChevronLeft size={24} color="#000" />
                </TouchableOpacity>
                <TouchableOpacity className="p-1" onPress={onSearchPress}>
                    <Search size={24} color="#4A90E2" />
                </TouchableOpacity>
            </View>
        </View>
    );
};