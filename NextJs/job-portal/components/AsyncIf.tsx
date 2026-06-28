import { ReactNode, Suspense } from "react";

type Props = {
  condition: () => Promise<boolean>;
  children: ReactNode;
  loadingFallback?: ReactNode;
  otherwise?: ReactNode;
};

export function AsyncIf({
  condition,
  children,
  loadingFallback,
  otherwise,
}: Props) {
  return (
    <Suspense fallback={loadingFallback}>
      <SuspendedComponent
        condition={condition}
        children={children}
        otherwise={otherwise}
      />
    </Suspense>
  );
}

async function SuspendedComponent({
  condition,
  children,
  otherwise,
}: Omit<Props, "loadingFallback">) {
  return (await condition()) ? children : otherwise;
}
