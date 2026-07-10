import { Background } from "@react-navigation/elements";
import { Text, View, StyleSheet, Image, Pressable, TextInput, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {useState} from "react"
import { Checkbox } from 'expo-checkbox';
import Entypo from '@expo/vector-icons/Entypo';
import { router } from "expo-router";
import { signIn, signUpNewUSer, verify } from "../auth/emailPassword.js"
import { useStore } from "../store/user.js";
import { signInWithGoogle } from "../auth/googleAuth.js";


export default function Index() {

  const {setUser} = useStore()
  const [entry, setEntry] = useState("Log In")
  const [isChecked, setChecked]= useState(false)
  const [visible, setVisible] = useState(false)
  const [start, setStart] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  // const [verification, setVerification] = useState(false)

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function route(param){
    router.push({
          pathname: "/(tabs)/home",
          params: {name : param}
        })
  }

  async function googlePass(){
    setLoading(true);
    const result = await signInWithGoogle();
    if (result?.success) {
      const { data: { user } } = await supabase.auth.getUser();
      
      // const name = user?.user_metadata?.fullName || user?.user_metadata?.name || "Google User";
      
      // setUser(name);
      router.push("/(tabs)/home");
    } else if (result?.error) {
      setError(result.error);
    }
    setLoading(false);
  }

  async function validationPass(){
    if (entry === "Sign up"){
      try{
      setLoading(true)
      const result = await signUpNewUSer(fullName, email, password)


      if (result.message) {
        
        setError(result.message)
        setLoading(false)
        return;
      }
      
      if (result.error){
        setError(result.error.message)
        setLoading(false)
      }else {
        route(result.data.user.user_metadata.fullName)
        setUser(result.data.user.user_metadata.fullName)
       setLoading(false)
      }
    }catch(err){
      setError(err.message)
    }
    }
    else{
      try{
        setLoading(true)
        const result = await signIn(email, password)

      if (result.message) {
      
        setError(result.message)
        setLoading(false)
        return;
      }
      
      if (result.error){
        setError(result.error.message)
        setLoading(false)
      }else {
        route(result.data.user.user_metadata.fullName)
        setUser(result.data.user.user_metadata.fullName)
       setLoading(false)
      }

        
      }catch(err){
        setError(err.message)
        setLoading(false)
      }
    }
    
    
  }
  function reset(){
    setError("")
    setStart(false)
    setFullName("")
    setEmail("")
    setPassword("")
  }

  // async function runVerification(){
  //   setLoading(true)
  //   const check = await verify()
  //   console.log({verificationResult: check})
  //   if(check.message){
  //     setError(check.message)
  //     setLoading(false)
  //   }else if(check.success){
  //     setLoading(false)
  //     router.push("/(tabs)/home")
      
  //   }else {
  //     setError("Something went wrong")
  //     setLoading(false)
  //   }
  //   setLoading(false)
  // }
  

  return (
    <SafeAreaView style={style.parent}>

      

      <Image style={style.image} source={require("../assets/images/home.jpg")} />
      

      {start && <Pressable onPress={()=> reset()} style={{backgroundColor: "#24242415", height: "100%", width: "100%", position: "absolute"}}></Pressable>}
      <View style={style.headline}>
        
        <Image style={style.logo} source={require("../assets/images/logo.png")}/>

        <View>
          <Text style={[style.headlineText, {fontFamily: "bold", fontSize: 28}]}>{start ? "GET STARTED NOW" : "FLASH FOODS"}</Text>
          <Text style={[style.headlineText, {fontFamily: "regular"}]}>{start ? "Create an account or Log In to explore our app" : "Craving something delicious but don't want to leave the couch? We bring your city's vibrant food scene straight to your doorstep. From your neighborhood's hidden gems to your favorite nationwide chains, explore thousands of menus tailored to your exact taste, budget, and dietary preferences." }</Text>
        </View>
      </View>

      {start &&
      <View style={style.form}>
        <View style={style.formOption}>
          <Pressable disabled={loading} onPress={()=> setEntry("Log In")} style={[style.formOptionList, entry === "Log In" ? {backgroundColor : "#FFFFFF"}  : ""]}>
            <Text>Log In</Text>
          </Pressable>

          <Pressable disabled={loading} onPress={()=> setEntry("Sign up")} style={[style.formOptionList, entry === "Sign up" ? {backgroundColor : "#FFFFFF"}  : ""]}>
            <Text>Sign up</Text>
          </Pressable>
        </View>

        {error && <View style={{ marginBottom: -20, marginTop: 5, alignItems: "center"}}><Text style={{ fontFamily: 'regular', fontSize: 12, color: "#ec1111"}}>{error}</Text></View>}

        {/* -----------------------login --------------------------------- */}
        {entry === "Log In" &&
        <View>
        <View style={style.field}>
          <View>
            <Text style={style.label}>
              Email
            </Text>
            <TextInput autoCapitalize="none" onChangeText={(email)=> setEmail(email)} editable={!loading} placeholder="johndoe@gmail.com" placeholderTextColor="#acacac" style={style.input}/>
          </View>
          <View >
            <Text style={style.label}>
              Password
            </Text>
            <View style={style.passwordInputContainer}>
              <TextInput onChangeText={(password)=> setPassword(password)} editable={!loading} style={style.passwordInput} secureTextEntry={!visible} placeholder={visible? "password1212" : "*********"} placeholderTextColor="#acacac"/>
              <Pressable hitSlop={20} onPress={()=>setVisible(!visible)}><Entypo name={visible ? "eye-with-line" : "eye"} size={20} color="#a5a5a5" /></Pressable>
            </View>
          </View>

        </View>

        <View style={style.btm}>
          <View style={style.btm}>
            <Checkbox disabled={loading} style={style.check} value={isChecked} onValueChange={ setChecked} color={isChecked ? '#4630EB' : undefined} />
            <Text style={style.btmLabel}>Remember me</Text>
          </View>
          <Pressable disabled={loading}><Text style={{color: "#4630EB"}}>Forgot PassWord ?</Text></Pressable>
        </View></View>}



        {/* -------------------signup  -------------------------- */}
        {entry === "Sign up" &&
        <View>
        <View style={style.field}>
          <View>
            <Text style={style.label}>
              Full Name
            </Text>
            <TextInput editable={!loading} onChangeText={(fullName)=> setFullName(fullName)} placeholder="John Doe" placeholderTextColor="#acacac" style={style.input}/>
          </View>

          <View>
            <Text style={style.label}>
              Email
            </Text>
            <TextInput editable={!loading} autoCapitalize="none" onChangeText={(email)=> setEmail(email)} keyboardType="email-address" placeholder="johndoe@gmail.com" placeholderTextColor="#acacac" style={style.input}/>
          </View>

          <View >
            <Text style={style.label}>
              Password
            </Text>
            <View style={style.passwordInputContainer}>
              <TextInput editable={!loading} style={style.passwordInput} onChangeText={(password)=> setPassword(password)} secureTextEntry={!visible} placeholder={visible? "password1212" : "*********"} placeholderTextColor="#acacac"/>
              <Pressable hitSlop={20} onPress={()=>setVisible(!visible)}><Entypo name={visible ? "eye-with-line" : "eye"} size={20} color="#a5a5a5" /></Pressable>
            </View>
          </View>

        </View>

        <View style={style.btm}>
          <View style={style.btm}>
            <Checkbox disabled={loading} style={style.check} value={isChecked} onValueChange={ setChecked} color={isChecked ? '#4630EB' : undefined} />
            <Text style={style.btmLabel}>Remember me</Text>
          </View>
          
        </View></View>}



        <View>
          <Pressable disabled={loading} onPress={()=> validationPass()} style={[style.pressable, loading && {backgroundColor:"#7678f3"}]}><Text style={{color: "#FFFFFF"}}>{entry}</Text></Pressable>
        
          <View style={style.altView}>
            <View style={style.line}></View>
            <Text style={style.alt}>Or</Text>
            <View style={style.line}></View>
          </View>
          
          <Pressable onPress={()=>googlePass()} disabled={loading} style={style.thirdParty}>
            <Image style={style.img} source={require("../assets/images/google.png")} />
            <Text>Continue with Google</Text>
          </Pressable>
          <Pressable disabled={loading} style={style.thirdParty}>
            <Image style={style.img} source={require("../assets/images/apple.png")} />
            <Text>Continue with Apple</Text>
          </Pressable>
        </View>

      </View>}
      {/* {verification &&
        <View style={style.parentn}>
          {error && <View style={{ marginBottom: -20, marginTop: 5, alignItems: "center"}}><Text style={{ fontFamily: 'regular', fontSize: 12, color: "#ec1111"}}>{error}</Text></View>}
          <Text style={{fontFamily: "bold", textAlign: "center", width: "70%"}}>CHECK YOUR EMAIL FOR VERIFICATION LINK, ONCE VERIFIED CLICK THE BUTTON BELOW</Text>
          <Pressable disabled={loading} onPress={()=>runVerification()} style={[style.btnnn, {backgroundColor: loading ? "#4183e6" : "#0501dd"}]}><Text style={{fontFamily: "regular", color: "#FFFFFF"}}>VERIFIED</Text></Pressable>
          { loading &&
            <View style={{position: "absolute", top: "50%"}}><ActivityIndicator size="large" /></View>
            }
        </View>
      } */}
      {!start && <Pressable style={style.start} onPress={()=> setStart(true)}><Text>Get Started</Text></Pressable>}
          { loading &&
      <View style={{position: "absolute", top: "50%"}}><ActivityIndicator size="large" /></View>
      }


    </SafeAreaView>
  );
}

const style = StyleSheet.create({
  // parentn: {
  //       justifyContent: "center",
  //       alignItems: "center",
  //       gap: 48,
  //       position: "absolute",
  //       backgroundColor: "yellow",
  //       width: "100%",
  //       alignSelf: "center",
  //       top: 48
  //       // height: "100%"
  //   },
  //   btnnn: {
  //       width: "50%",
  //       height: 48,
  //       backgroundColor: "#0501dd",
  //       alignItems: "center",
  //       justifyContent: "center",
  //       borderRadius: 24
  // },
  logo: {
    width: 80,
    height: 80
  },
  image: {
    position: "absolute",
    objectFit: "cover",
    width: "100%",
    bottom: 0,
    height: "100%"
  },
  start: {
    position: "absolute",
    backgroundColor: "#2969E8",
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    bottom: 40,
    width: "80%"
    },
    passwordInput: {
    width: "90%"
  },
  passwordInputContainer: {
    borderWidth: 1,
    borderColor: "#F5F6F9",
    height: 48,
    marginBottom: 20,
    borderRadius: 12,
    paddingHorizontal: 20,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  img: {
    width: 20,
    height: 20,
  },
  thirdParty: {
    height: 48,
    borderWidth: 1,
    borderColor: "#dadada",
    borderRadius: 12,
    marginBottom: 20,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12
  },
  line:{
    borderBottomWidth: 1,
    borderBottomColor: "#dadada",
    backgroundColor: "yellow",
    height: 1,
    width: "45%"
  },
  altView: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 20
  },
  alt: {
    color: "#a5a5a5"
  },
  pressable: {
    backgroundColor: "#2969E8",
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center"
  },
  btmLabel: {
    color: "#5f5f5f"
  },
  btm: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12
  },
  parent: {
    backgroundColor: "#161D25",
    flex: 1,
    alignItems: "center"
  },
  headline: {
    marginTop: 72,
    marginBottom: 36,
    paddingHorizontal: 32,
    width: "100%",
    
  },
  headlineText: {
    color: "white",
  },
  form: {
    backgroundColor: "#FFFFFF",
    width:"100%",
    position: "absolute",
    bottom: 0,
    height: "76%",
    borderTopRightRadius: 28,
    borderTopLeftRadius: 28,
    paddingHorizontal: 32,
  },
  formOption: {
    backgroundColor: "#F5F6F9",
    display: "flex",
    flexDirection: "row",
    marginTop: 36,
    justifyContent: "space-between",
    paddingHorizontal: 5,
    paddingVertical: 5,
    borderRadius: 12
  },
  formOptionList: {
    height: 36,
    width: "49%",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8
    
  },
  input: {
    borderWidth: 1,
    borderColor: "#F5F6F9",
    height: 48,
    marginBottom: 20,
    borderRadius: 12,
    paddingHorizontal: 20
  },
  label: {
    color: "#5f5f5f",
    marginBottom: 8
  },
  field:{
    marginTop: 28
  },
  check: {
    width: 16,
    height: 16,
    marginRight: 12
  }
})