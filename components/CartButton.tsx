import { images } from "@/constants";
import { TouchableOpacity, Image } from "react-native";
import CartItemsCount from "./CartItemsCount";

export default function CartButton() {
  return (
    <TouchableOpacity className="cart-btn">
      <Image source={images.bag} className="size-5" resizeMode="contain" />
     <CartItemsCount />
    </TouchableOpacity>
  );
}
