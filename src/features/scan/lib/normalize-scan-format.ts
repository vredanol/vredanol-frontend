import type { ScanFormat } from '@/entities/scan';

/**
 * Преобразует сырой формат от Capacitor ML Kit или html5-qrcode
 * во внутренний формат приложения (ScanFormat).
 *
 * Принимает строку (ML Kit / formatName) или число (Html5QrcodeSupportedFormats).
 */
export const normalizeScanFormat = (rawFormat: unknown): ScanFormat => {
  if (
    rawFormat === 'EAN_13' ||
    rawFormat === 'EAN_8' ||
    rawFormat === 9 || // Html5QrcodeSupportedFormats.EAN_13
    rawFormat === 10 // Html5QrcodeSupportedFormats.EAN_8
  ) {
    return 'ean';
  }

  if (
    rawFormat === 'DATA_MATRIX' ||
    rawFormat === 6 // Html5QrcodeSupportedFormats.DATA_MATRIX
  ) {
    return 'datamatrix';
  }

  return 'id';
};
