import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { Text, View } from 'react-native';

import { ScreenWrapper } from '@/components/layout/ScreenWrapper';
import { AppButton } from '@/components/ui/AppButton';
import { AppInput } from '@/components/ui/AppInput';
import { safeErrorMessage } from '@/lib/errors/app-error';

import { signupSchema, type SignupInput } from '../schemas/auth.schemas';
import { signup } from '../services/auth.service';

export function SignupScreen() {
  const { control, handleSubmit, setError, formState } = useForm<SignupInput>({ resolver: zodResolver(signupSchema), defaultValues: { fullName: '', email: '', password: '' } });
  const submit = handleSubmit(async (values) => {
    try { await signup(values); } catch (error) { setError('root', { message: safeErrorMessage(error) }); }
  });
  return (
    <ScreenWrapper>
      <View className="gap-6 pt-12">
        <Text className="text-4xl font-black text-white">Create your pass</Text>
        <Controller control={control} name="fullName" render={({ field, fieldState }) => <AppInput label="Full name" value={field.value} onChangeText={field.onChange} error={fieldState.error?.message} />} />
        <Controller control={control} name="email" render={({ field, fieldState }) => <AppInput label="Email" autoCapitalize="none" keyboardType="email-address" value={field.value} onChangeText={field.onChange} error={fieldState.error?.message} />} />
        <Controller control={control} name="password" render={({ field, fieldState }) => <AppInput label="Password" secureTextEntry value={field.value} onChangeText={field.onChange} error={fieldState.error?.message} />} />
        {formState.errors.root ? <Text className="text-rose-300">{formState.errors.root.message}</Text> : null}
        <AppButton title="Sign up" onPress={submit} loading={formState.isSubmitting} />
        <Link href="/(auth)/login" className="text-center font-semibold text-violet-200">Already registered? Log in</Link>
      </View>
    </ScreenWrapper>
  );
}
