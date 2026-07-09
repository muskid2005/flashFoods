import { View, Text, Image, StyleSheet } from "react-native";
import Entypo from '@expo/vector-icons/Entypo';
    
            
export default function Head({title, location, img, stylen}){
    return(
        <View style={style.head}>
            <View style={style.top}>
                <Entypo style={style.icon} name="location-pin" size={20} color="#FFFFFF" />
                <View>
                    <Text style={[{fontFamily: "regular", fontSize: 12}, stylen]}>{title}</Text>
                    <Text style={[{fontFamily: "bold", fontSize: 16}, stylen]}>{location}</Text>
                </View>
            </View>
            {img}
        </View>
    )
}            
            
const style = StyleSheet.create({
    head: {
        display: "flex",
        flexDirection: "row",
        justifyContent: 'space-between'
    },
    top: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 16
    },
    icon: {
        backgroundColor: "#4630EB",
        padding: 5,
        borderRadius: 20
    },
})            
            