export type WebQrScannerProps = React.HTMLAttributes<HTMLDivElement> & {
  onSuccess?: (value: string) => void;
  onError?: (error: Error) => void;
};
