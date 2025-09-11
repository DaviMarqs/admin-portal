import React from "react";
import InputMask from "react-input-mask";

type MaskedInputProps = React.ComponentProps<typeof InputMask> & {
  error?: string;
};

export function MaskedInput({ error, ...props }: MaskedInputProps) {
  return (
    <div>
      <InputMask
        {...props}
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}
