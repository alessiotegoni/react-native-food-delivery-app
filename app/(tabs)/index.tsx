import { images, offers } from "@/constants";
import {
  FlatList,
  Image,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import cn from "clsx";
import CartButton from "@/components/CartButton";

export default function Index() {
  // Se ho bisogno di un bottone che all'active (click) si abbassi di opacita
  // TouchableOpacity e' quello giusto mentre invece se ho bisogno di un
  // bottone che non ha bisogno di quello e che necessita di gestire all'interno
  // qualora esso sia hovered o pressed allora Pressable e' il componente giusto

  return (
    <SafeAreaView className="flex-1">
      <FlatList
        data={offers}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => {
          const isEven = index % 2 === 0;

          return (
            <View key={item.id}>
              <Pressable
                className={cn(
                  "offer-card",
                  isEven ? "flex-row-reverse" : "flex-row"
                )}
                style={{ backgroundColor: item.color }}
                android_ripple={{ color: "#fffff22" }}
                // Effetto android quando clicchi un pulsante che c'e l'onda
                // che parte dal punto del click e si espande (ricorda effetto button di mui)
              >
                {({ pressed }) => (
                  <>
                    <View className="h-full w-1/2">
                      <Image
                        source={item.image}
                        className="size-full"
                        resizeMode="contain"
                      />
                    </View>
                    <View
                      className={cn(
                        "offer-card__info",
                        isEven ? "pl-10" : "pr-10"
                      )}
                    >
                      <Text className="h1-bold leading-tight text-white">
                        {item.title}
                      </Text>
                      <Image
                        source={images.arrowRight}
                        className="size-10"
                        resizeMode="contain"
                        tintColor="#fff"
                      />
                    </View>
                  </>
                )}
              </Pressable>
            </View>
          );
        }}
        ListHeaderComponent={
          <View className="flex-between flex-row w-full my-5 px-5">
            <View className="flex-start">
              <Text className="small-bold text-primary">DELIVER TO</Text>
              <TouchableOpacity className="flex-center flex-row gap-x-1 mt-0.5">
                <Text className="paragraph-bold text-dark-100">Italy</Text>
                <Image
                  source={images.arrowDown}
                  className="size-3"
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>

            <CartButton />
          </View>
        }
        contentContainerClassName="pb-28 px-5"
      />
    </SafeAreaView>
  );
}
