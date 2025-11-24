import { images } from "@/constants";
import { TouchableOpacity, Image } from "react-native";
import CartItemsCount from "./CartItemsCount";
import { Link } from "expo-router";

export default function CartButton() {
  return (
    <Link href="/(tabs)/cart" asChild>
      <TouchableOpacity className="cart-btn">
        <Image source={images.bag} className="size-5" resizeMode="contain" />
        <CartItemsCount />
      </TouchableOpacity>
    </Link>
  );
}
