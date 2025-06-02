import { useSSO } from '@clerk/clerk-expo';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// import LoadingScreen from '@/components/LoadingScreen';
import LoadingScreen from '../../components/LoadingScreen'; // Import the LoadingScreen

const {width, height} = Dimensions.get('window')

export default function Login() {  // Capitalized component name
  const router = useRouter();
  const {startSSOFlow} = useSSO()
  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = async () => {
    setIsLoading(true);
    try {
      const {createdSessionId,setActive} = await startSSOFlow({strategy:'oauth_google'})
      if(setActive && createdSessionId){
        setActive({session:createdSessionId})
        router.replace('/(tabs)')
      }
    } catch (error) {
      console.error('OAuth error',error)
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <LoadingScreen message="Signing you in..." />;
  }

  return (
    <View style={styles.container}>
        <View style={styles.brandSection}>
            <View style={styles.logoContainer}>
                <Ionicons name='map' size={32} color={'white'}/>
            </View>
            <Text style={styles.appName}>Rover</Text>
            <Text style={styles.tagLine}>Don't get trapped.</Text>
        </View>

        <View style={styles.illustrationContainer}>
            <Image 
            source={require('../../assets/images/navigator-bro.png')}
            style={styles.illustration}
            resizeMode='cover'
            />
        </View>


        <View style={styles.loginSection}>
            <TouchableOpacity
            style={styles.googleButton}
            onPress={handleSignIn}
            activeOpacity={0.9}
            >
                <View style={styles.googleIconContainer}>
                    <Ionicons name='logo-google' size={20} color={'grey'}/>
                </View>
                <Text style={styles.googleButtonText}>Continue with Google</Text>
            </TouchableOpacity>

            <Text style={styles.termsText}>
                By continuing, you agree to our Terms and Privacy Policy. 
            </Text>
        </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container:{
    backgroundColor: "black",
    flex:1
  },
  brandSection:{
    alignItems:'center',
    marginTop: height * 0.12
  },
  logoContainer:{
    width:60,
    height:60,
    borderRadius:18,
    backgroundColor: "grey",
    justifyContent:'center',
    alignItems:'center',
    marginBottom:20
  },
  appName:{
    fontSize:42,
    fontWeight:'700',
    color: "white",
    letterSpacing: 0.5,
    marginBottom:8,
  },
  tagLine:{
    fontSize:16,
    color:"grey",
    letterSpacing:1
  },
  illustrationContainer:{
    flex:1,
    justifyContent:'center',
    alignItems:'center',
    paddingHorizontal:40
  },
  illustration:{
    width:width * 0.60,
    height:width * 0.60,
    maxHeight: 280
  },
  loginSection:{
    width:'100%',
    paddingHorizontal:24,
    paddingBottom:40,
    alignItems:'center'
  },
  googleButton:{
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'center',
    backgroundColor:"white",
    paddingVertical:16,
    paddingHorizontal:24,
    borderRadius:14,
    marginBottom:20,
    width:'100%',
    maxWidth:300,
    shadowColor:'#000',
    shadowOffset:{
      width:0,
      height:4
    },
    shadowOpacity:0.15,
    shadowRadius:12,
    elevation:5
  },
  googleIconContainer:{
    width:24,
    height:24,
    justifyContent:'center',
    alignItems:'center',
    marginRight:12
  },
  googleButtonText:{
    fontSize:16,
    fontWeight:'600',
    color:"black"
  },
  termsText:{
    textAlign:'center',
    fontSize:12,
    color:"grey",
    maxWidth:280
  }
})