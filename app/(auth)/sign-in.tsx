import { router } from 'expo-router'
import { View, Text, Button } from 'react-native'

export default function SignInScreen() {
  return (
    <View>
      <Text>SignInScreen</Text>
      {/* Per bottoni veramente semplici si puo utilizzare anche Button */}
      <Button title='Sign Up' onPress={() => router.push("/(auth)/sign-up")} />
    </View>
  )
}
