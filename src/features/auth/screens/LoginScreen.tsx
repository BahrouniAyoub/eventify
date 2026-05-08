import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { Text, View } from 'react-native';

import { ScreenWrapper } from '@/components/layout/ScreenWrapper';
import { AppButton } from '@/components/ui/AppButton';
import { AppInput } from '@/components/ui/AppInput';
import { safeErrorMessage } from '@/lib/errors/app-error';

import { loginSchema, type LoginInput } from '../schemas/auth.schemas';
import { login } from '../services/auth.service';

export function LoginScreen() {
  const { control, handleSubmit, setError, formState } = useForm<LoginInput>({ resolver: zodResolver(loginSchema), defaultValues: { email: '', password: '' } });
  const submit = handleSubmit(async (values) => {
    try { await login(values); } catch (error) { setError('root', { message: safeErrorMessage(error) }); }
  });
  return (
    <ScreenWrapper>
      <View className="gap-6 pt-12">
        <Text className="text-4xl font-black text-white">Welcome back</Text>
        <Controller control={control} name="email" render={({ field, fieldState }) => <AppInput label="Email" autoCapitalize="none" keyboardType="email-address" value={field.value} onChangeText={field.onChange} error={fieldState.error?.message} />} />
        <Controller control={control} name="password" render={({ field, fieldState }) => <AppInput label="Password" secureTextEntry value={field.value} onChangeText={field.onChange} error={fieldState.error?.message} />} />
        {formState.errors.root ? <Text className="text-rose-300">{formState.errors.root.message}</Text> : null}
        <AppButton title="Log in" onPress={submit} loading={formState.isSubmitting} />
        <Link href="/(auth)/signup" className="text-center font-semibold text-violet-200">New here? Sign up</Link>
      </View>
    </ScreenWrapper>
  );
}
