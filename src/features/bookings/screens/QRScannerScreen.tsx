import { CameraView, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { Text, View } from 'react-native';

import { ScreenWrapper } from '@/components/layout/ScreenWrapper';
import { AppButton } from '@/components/ui/AppButton';
import { useCheckInBooking } from '../hooks/use-bookings';

export function QRScannerScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [message, setMessage] = useState('Scan a confirmed ticket.');
  const checkIn = useCheckInBooking();
  if (!permission?.granted) return <ScreenWrapper><View className="gap-4"><Text className="text-white">Camera access is required to scan tickets.</Text><AppButton title="Allow camera" onPress={requestPermission} /></View></ScreenWrapper>;
  return (
    <ScreenWrapper scroll={false}>
      <View className="flex-1 gap-4">
        <CameraView className="flex-1 overflow-hidden rounded-4xl" barcodeScannerSettings={{ barcodeTypes: ['qr'] }} onBarcodeScanned={async ({ data }) => { if (checkIn.isPending) return; try { await checkIn.mutateAsync(data); setMessage('Ticket checked in.'); } catch (error) { setMessage(error instanceof Error ? error.message : 'Invalid ticket.'); } }} />
        <Text className="text-center text-lg font-bold text-white">{message}</Text>
      </View>
    </ScreenWrapper>
  );
}
