import { SafeAreaView } from "react-native-safe-area-context";
import { Text, Pressable, StyleSheet, View, TextInput, Image, FlatList, } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useState, useEffect, } from "react";
import { foodData } from "../../utils/food.js";
import { parse } from "expo-linking";
import Head from "../../components/header.jsx";

const heroImg = {
    0 : {url: require("../../assets/images/fried-rice.png"),
                description: "Enjoy a 10% discount on our classic Fried Rice today, and indulge in that vibrant, fanimorous taste you love!", 
                food : "Fried Rice" },
    1 : {url: require("../../assets/images/jollof.png"),
                description: "Enjoy a 10% discount on our signature Jollof Rice today, and treat yourself to that uniquely rich and fanimorous taste you love!", 
                food : "Jollof Rice" },
    2 : {url: require("../../assets/images/spag.png"),
                description: "Enjoy a 10% discount on our delicious Spaghetti today, and treat yourself to that perfectly seasoned, fanimorous taste you love!", 
                food : "Spagetti" },
    3 : {url: require("../../assets/images/soup.png"),
                description: "Enjoy a 10% discount on our freshly made Soup today, and savor that comforting, fanimorous taste you love!", 
                food : "Soup" },
}


export default function Home(){
    const {name} = useLocalSearchParams ()
    const [current, SetCurrent] = useState(1)
    const [hold, setHold] = useState(false)
    const [query, setQuery] = useState('')



    useEffect(()=> {
        if (hold) return;
        const change = setInterval(()=>{
            SetCurrent((prev)=> ((prev + 1))% 4)
        }, 3000)

        return () => clearInterval(change)
    } ,[hold])

    const timeGreet = () => {
        const hour = new Date().getHours()

        if(hour < 12){
            return "Good Morning,"
        }else if (hour < 17 ){
            return "Good Afternoon,"
        }else{
            return "Good Evening,"
        }
    }

    const listDisplay = ({item})=>(
            <View style={style.child}>
                <Image source={{uri: item.image}} style={style.img}/>
                <View style={{padding: 8,}}>
                    <Text style={{position: "absolute", top: -30, left: 8, backgroundColor: "#db0707", padding: 4, color: "#ffffff", borderRadius: 8, fontFamily: "regular", fontSize:12}}>{item.discount}</Text>
                    <Text style={{position: "absolute", top: -30, right: 8, backgroundColor: "#00bd10", padding: 4, color: "#ffffff", borderRadius: 8, fontFamily: "regular", fontSize:12}}>{`₦ ${item.price}`}</Text>
                    <Text style={{fontFamily: "bold", fontSize: 16, width: 148}}>{item.name}</Text>
                    <Text style={{fontFamily: "regular", fontSize: 12, width: 148}}>{item.taste}</Text>
                </View>
                
            </View>
        )

        const searchData = foodData.filter((item)=> item.name.includes(query))
        
        


    return (
        <SafeAreaView style={style.safeArea}>

            <Head title="Shop Location" location="24 SEA ROAD, RAILWAY ROUTE" img={<Image source={require("../../assets/images/logo.png")} style={{width: 52, height: 52}} />} />

            <Text style={style.greet}>{`${timeGreet()} ${name}`}</Text>
            
            <View style={style.search}>
                <TextInput placeholder="Search Food..." onChangeText={(val)=>setQuery(val)} placeholderTextColor="#838383" />
                <FontAwesome name="search" size={24} color="black" />
            </View>

            <Pressable onPressIn={()=>setHold(true)} onPressOut={()=>setHold(false)} style={style.hero}>
                <View style={style.brief}>
                    <Text style={{color: "#ffffff", fontFamily: "bold",fontSize: 24}}>{heroImg[current].food}</Text>
                    <Text style={{color: "#ffffff", fontFamily: "regular",fontSize: 12}}>{heroImg[current].description}</Text>
                </View>
                <Image style={style.heroImg} source={heroImg[current].url} />
            </Pressable>
            
            <FlatList style={{marginTop: 24,}} horizontal={false} numColumns={2} columnWrapperStyle={{gap: 24}} contentContainerStyle={style.container} renderItem={listDisplay} data={query ?  searchData : foodData } keyExtractor={(x)=>(x.id)}> </FlatList>

        </SafeAreaView>
        
    )
}


const style = StyleSheet.create({
    container: {
        gap: 24,
        justifyContent: "center",
        paddingVertical: 16
    },
    child: {
        width: 160,
        backgroundColor: "#dadada",
        borderRadius: 12
        
    },
    img: {
        width:"100%",
        height: 148,
        borderTopRightRadius: 12,
        borderTopLeftRadius: 12,
    },
    brief: {
        marginLeft: 20,
        width: 164,
    },
    heroImg: {
        width: 160,
        height: 180,
        borderTopRightRadius: 24,
        borderBottomRightRadius: 24,
        marginRight: 1
    },
    hero: {
        width: "100%",
        backgroundColor: "#000000",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 24,
        borderRadius: 24
    },
    
    search: {
        borderWidth: 1,
        borderColor: "#838383",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: "24",
        borderRadius: 24,
        height: 48,
        marginTop: 16
    },
    greet: {
        fontFamily: "semiBold",
        marginTop: 24

    },
    safeArea: {
        flex: 1,
        paddingHorizontal: 36,
        paddingTop: 28
    }
})