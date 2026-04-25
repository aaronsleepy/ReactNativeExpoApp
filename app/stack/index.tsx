import { Image } from "expo-image";
import { Stack, useNavigation } from "expo-router";
import { useEffect, useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

function LogoTitle() {
  return (
    <Image
      style={styles.image}
      source={{
        uri: "https://wimg.sedaily.com/news/legacy/2023/07/03/29RZKV8945_9.png",
      }}
    />
  );
}

const styles = StyleSheet.create({
  image: {
    width: 50,
    height: 50,
  },
});

export default function StackScreen() {
  const navigation = useNavigation();
  const [count, setCount] = useState(0);

  useEffect(() => {
    navigation.setOptions({
      headerShown: true,
    });
  }, [navigation]);

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Stack.Screen
        options={{
          headerTitle: (props) => <LogoTitle {...props} />,
          headerRight: () => (
            <Button onPress={() => setCount((c) => c + 1)} title="Increment" />
          ),
        }}
      />
      <Text>Stack Screen</Text>
      <Text>Count: {count}</Text>
    </View>
  );
}
