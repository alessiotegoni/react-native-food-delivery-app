import CustomButton from "@/components/CustomButton";
import CustomInput from "@/components/CustomInput";
import { createUser } from "@/lib/appwrite/api/menu";
import { Link, router } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { Alert, Text, View } from "react-native";

export default function SignUpScreen() {
  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  async function onSubmit(data: {
    name: string;
    email: string;
    password: string;
  }) {
    try {
      await createUser(data);

      Alert.alert("Success", "User signed up succesfully");
      router.replace("/");
    } catch (err: any) {
      Alert.alert("Error", err.message);
    }
  }

  const errors = form.formState.errors;
  const isSubmitting = form.formState.isSubmitting;

  return (
    <View className="gap-10 bg-white rounded-lg p-5 mt-5">
      <Controller
        control={form.control}
        rules={{ required: true }}
        name="name"
        render={({ field: { onChange, ...restField } }) => (
          <View className="gap-3">
            <CustomInput
              label="Name"
              placeholder="Enter your name"
              onChangeText={onChange}
              {...restField}
            />
            {errors.name && (
              <Text className="text-red-400">This is required.</Text>
            )}
          </View>
        )}
      />
      <Controller
        control={form.control}
        rules={{ required: true }}
        name="email"
        render={({ field: { onChange, ...restField } }) => (
          <View className="gap-3">
            <CustomInput
              label="Email"
              placeholder="Enter your email"
              keyboardType="email-address"
              onChangeText={onChange}
              {...restField}
            />
            {errors.email && (
              <Text className="text-red-400">This is required.</Text>
            )}
          </View>
        )}
      />
      <Controller
        control={form.control}
        rules={{ required: true }}
        name="password"
        render={({ field: { onChange, ...restField } }) => (
          <View className="gap-3">
            <CustomInput
              label="password"
              placeholder="Enter your password"
              secureTextEntry
              onChangeText={onChange}
              {...restField}
            />
            {errors.password && (
              <Text className="text-red-400">This is required.</Text>
            )}
          </View>
        )}
      />

      <CustomButton
        title="Sign In"
        className={isSubmitting ? "opacity-50" : ""}
        isLoading={isSubmitting}
        disabled={isSubmitting}
        onPress={form.handleSubmit(onSubmit)}
        activeOpacity={0.5}
      />

      <View className="justify-center mt-2 flex-row gap-2">
        <Text className="base-regular text-gray-100">
          Have already an account?
        </Text>
        <Link
          href="/sign-in"
          className="base-bold text-primary"
          lineBreakStrategyIOS="push-out"
        >
          Sign In
        </Link>
      </View>
      {/* Per bottoni veramente semplici si puo utilizzare anche Button
      <Button title="Sign Up" onPress={() => router.push("/(auth)/sign-up")} /> */}
    </View>
  );
}
