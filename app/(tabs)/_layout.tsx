import { Redirect, Slot, Tabs } from 'expo-router'
import { View, Text } from 'react-native'

export default function TabsLayout() {
    const isAuthenticated = false

    if (!isAuthenticated) {
        return <Redirect href='/sign-in' />
    }

  return (
    <Tabs screenOptions={{ headerShown: false }} />
  )
}
