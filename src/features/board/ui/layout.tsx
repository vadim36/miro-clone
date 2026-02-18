import type { Ref } from "react";

export function Layout({
  children,
  ...props
}: {
  children: React.ReactNode;
  ref?: Ref<HTMLDivElement>;
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className="grow relative" tabIndex={0} {...props}>
      {children}
    </div>
  );
}
