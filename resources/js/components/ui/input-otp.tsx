import * as OTPInputPrimitive from "@ui-sdk/react/otp-input"
import { Minus } from "lucide-react"
import * as React from "react"

import { cn } from "@/lib/utils"

function InputOTP({
  className,
  ...props
}: Omit<React.ComponentProps<typeof OTPInputPrimitive.OTPInput>, "className"> & {
  className?: string
}) {
  return (
    <OTPInputPrimitive.OTPInput
      className={cn(
        "flex items-center gap-2 has-[:disabled]:opacity-50 data-disabled:cursor-not-allowed",
        className
      )}
      {...props}
    />
  )
}

function InputOTPGroup({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof OTPInputPrimitive.OTPInputGroup>,
  "className"
> & {
  className?: string
}) {
  return (
    <OTPInputPrimitive.OTPInputGroup
      className={cn("flex items-center", className)}
      {...props}
    />
  )
}

function InputOTPSlot({
  className,
  ...props
}: Omit<
  React.ComponentProps<typeof OTPInputPrimitive.OTPInputSlot>,
  "className" | "children"
> & {
  className?: string
}) {
  return (
    <OTPInputPrimitive.OTPInputSlot
      className={cn(
        "relative flex h-9 w-9 items-center justify-center border-y border-r border-input text-sm shadow-sm transition-all first:rounded-l-md first:border-l last:rounded-r-md data-active:z-10 data-active:ring-1 data-active:ring-ring",
        className
      )}
      {...props}
    >
      {({ char, hasFakeCaret }) => (
        <>
          {char}
          {hasFakeCaret && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="h-4 w-px animate-caret-blink bg-foreground duration-1000" />
            </div>
          )}
        </>
      )}
    </OTPInputPrimitive.OTPInputSlot>
  )
}

function InputOTPSeparator({
  ...props
}: Omit<
  React.ComponentProps<typeof OTPInputPrimitive.OTPInputSeparator>,
  "children"
>) {
  return (
    <OTPInputPrimitive.OTPInputSeparator {...props}>
      <Minus />
    </OTPInputPrimitive.OTPInputSeparator>
  )
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator }
