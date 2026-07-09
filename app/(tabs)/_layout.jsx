import { Tabs } from "expo-router";
import Octicons from '@expo/vector-icons/Octicons';
import { View, StyleSheet } from "react-native";
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
// import { useFonts } from "expo-font";

function TabIcon({isFocused, icon}){
    return (
        <View style={style.active}>
            {icon}
            {isFocused && <View style={style.indicator}></View>}
        </View>
    )
}

export default function TabsLayout() {
 
  return <Tabs screenOptions={{headerShown: false,tabBarStyle: style.bar}} >
        <Tabs.Screen 
        options={{
            title:"",
            tabBarIcon: ({focused})=> <TabIcon isFocused={focused} icon={<Octicons name={focused ? "home-fill" : "home"} size={24} color="#161D25"/>} />
        }} name="home" />
        <Tabs.Screen 
        options={{
            title:"",
            tabBarIcon: ({focused})=> <TabIcon isFocused={focused} icon={<FontAwesome5 name={focused ? "user-alt" : "user"} size={24} color="#161D25" />} />
        }} name="profile" />
    </Tabs>;
}


const style = StyleSheet.create({
    bar: {
        height: 76,
        paddingTop: 16
    },
    active: {
        alignItems: "center",
    },
    indicator: {
        width: 20,
        height: 4,
        backgroundColor: "#161D25",
        marginTop: 4,
        borderRadius: 2
    }
})