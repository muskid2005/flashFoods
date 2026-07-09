import { View, Text, StyleSheet, Image, Pressable, Switch } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import Head from "../../components/header.jsx"
import Entypo from '@expo/vector-icons/Entypo';
import AntDesign from '@expo/vector-icons/AntDesign';
import { useState } from "react";
import { useStore } from "../../store/user.js";
import { signOut } from "../../auth/emailPassword.js";
import { router } from "expo-router";

export default function Profile(){

    const {name, clearUser} = useStore()
    const [logout, setLogout] = useState(false)
    const [isOn, setisOn] = useState(false)
    const toggle = () => setisOn((prev)=> (!prev))

    function logOut(){
        try{
            clearUser()
            signOut()
            router.replace("/")
        }catch(err){
            alert(err)
        }
        
    }

    return (
        <SafeAreaView style={style.safeArea}>

            <View style={style.top}>
                <Head title="Your Location" stylen={{color:"#ffffff" }} location="OPP CROSS RD, CLINIC AREA" />
                <View>
                    <Image style={style.img} source={{uri: "https://i.pinimg.com/736x/7e/46/c6/7e46c6d2798eff446b365c5246f4c9ca.jpg"}} />
                    <View style={style.active}></View>
                    <Text style={{fontFamily: "bold", fontSize: 16, textAlign: "center"}}>{name}</Text>
                </View>
            </View>

            <View style={style.section}>
                <Text style={{fontFamily: "bold", fontSize: 16}}>ACCOUNT</Text>
                <View style={style.sectionChild}>
                    <View style={{display: "flex", flexDirection: "row", gap:12}}>
                        <AntDesign name="user" size={16} color="#161D25" />
                        <Text style={{fontFamily: "regular"}}>Personal Details</Text>
                    </View>
                    <Entypo name="chevron-right" size={20} color="#161D25" />
                </View>

                <View style={style.sectionChild}>
                    <View style={{display: "flex", flexDirection: "row", gap:12}}>
                        <Entypo name="lock" size={16} color="#161D25" />
                        <Text style={{fontFamily: "regular"}}>Security Details</Text>
                    </View>
                    <Entypo name="chevron-right" size={20} color="#161D25" />
                </View>
            </View>

            <View style={style.section}>
                <View style={{display:"flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", }}>
                    <Text style={{fontFamily: "bold", fontSize: 16}}>NOTIFICATION</Text>
                    <Switch value={isOn} onValueChange={toggle} trackColor={{true: "#9ab6f0", false: ""}} thumbColor={isOn? "#2969E8" : "#1b1b52"}/>
                </View>
                <View style={style.sectionChild}>
                    <View style={{display: "flex", flexDirection: "row", gap:12}}>
                        <AntDesign name="user" size={16} color="#161D25" />
                        <Text style={{fontFamily: "regular"}}>Privacy Policy</Text>
                    </View>
                    <Entypo name="chevron-right" size={20} color="#161D25" />
                </View>

                <View style={style.sectionChild}>
                    <View style={{display: "flex", flexDirection: "row", gap:12}}>
                        <Entypo name="lock" size={16} color="#161D25" />
                        <Text style={{fontFamily: "regular"}}>Contact Us</Text>
                    </View>
                    <Entypo name="chevron-right" size={20} color="#161D25" />
                </View>

                <View style={style.sectionChild}>
                    <View style={{display: "flex", flexDirection: "row", gap:12}}>
                        <AntDesign name="setting" size={16} color="#161D25" />
                        <Text style={{fontFamily: "regular"}}>App settings</Text>
                    </View>
                    <Entypo name="chevron-right" size={20} color="#161D25" />
                </View>
            </View>

            <View style={{width: "100%", marginTop: 36}}>
                <Pressable onPress={()=> setLogout(true)} style={style.btn}><Text>LOG OUT</Text></Pressable>
            </View>
            {logout && 
            <View style={style.logout}>
                <Text style={{fontFamily: "bold", fontSize: 14}}>ARE YOU SURE YOU WANT TO LOG OUT??</Text>
                <View style={style.opt}>
                    <Pressable hitSlop={20} style={{width:48, alignItems: "center", justifyContent: "center", height: 24, backgroundColor: "#db3e00", borderRadius: 5}} onPress={()=> logOut()}><Text style={{fontFamily: "regular", color: "#ffffff", fontSize: 12}}>yes</Text></Pressable>
                    <Pressable hitSlop={20} style={{width:48, alignItems: "center", justifyContent: "center", height: 24, backgroundColor: "#27d404", borderRadius: 5}} onPress={()=> setLogout(false)}><Text style={{fontFamily: "regular", color: "#ffffff", fontSize: 12}}>no</Text></Pressable>
                </View>
            </View>}
        </SafeAreaView>
    )
}

const style = StyleSheet.create({
    opt: {
        display: "flex",
        flexDirection: "row",
        width: 180,
        justifyContent: "space-between",
        marginTop: 24
    },
    logout: {
        backgroundColor: "#e2e2e2",
        
        borderRadius: 16,
        height: 120,
        position: "absolute",
        alignSelf: "center",
        top: 400,
        alignItems: "center",
        paddingVertical: 24,
        paddingHorizontal: 24
    },
    btn: {
        alignSelf: "center",
        borderWidth: 1,
        paddingVertical: 16,
        paddingHorizontal: 52,
        borderRadius: 12
    },
    sectionChild: { paddingHorizontal: 8, marginTop: 8, display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between"},
    section: {
        backgroundColor: "#ffffff",
        marginHorizontal: 36,
        borderRadius: 12,
        padding: 16,
        marginTop: 16
    },
    active: {
        width: 12,
        height: 12,
        backgroundColor: "#00b436",
        position: "absolute",
        borderRadius: 6,
        bottom: 44,
        left: "36%"
    },
    top: {
        gap: 84,
        position: "absolute",
        backgroundColor: "#161D25",
        width: "100%",
        paddingTop: 84,
        paddingHorizontal: 36,
        height: 300,
        borderBottomRightRadius: 300,
        borderBottomLeftRadius: 300,
    },
    img: {
        width: 120,
        height: 120,
        borderRadius: 60,
        alignSelf: "center",
        borderWidth: 5,
        borderColor: "#f1f1f1"
    },
    safeArea: {
        flex: 1,
        // paddingHorizontal: 36,
        paddingTop: 328,
        // backgroundColor: "green"
    }
})