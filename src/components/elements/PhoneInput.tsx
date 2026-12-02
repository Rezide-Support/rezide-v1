import { forwardRef } from "react";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger } from "../ui/select";
import {
  CountryIso2,
  FlagImage,
  defaultCountries,
  parseCountry,
  usePhoneInput,
} from "react-international-phone";

export interface PhoneInputProps extends React.ComponentProps<typeof Input> {
  // value?: string;
  onValueChange: (phone: string) => void | Promise<void>;
}

export const PhoneInput = forwardRef<typeof Input, PhoneInputProps>(
  ({ className, value, onValueChange, ...props }, ref) => {
    const {
      inputValue,
      phone,
      country,
      setCountry,
      handlePhoneValueChange,
      inputRef,
    } = usePhoneInput({
      defaultCountry: "in",
      countries: defaultCountries,
      value: typeof value === "string" ? value : "",
      onChange: (data) => onValueChange(data?.phone || ""),
      preferredCountries: ["in"],
    });

    return (
      <div className="flex flex-wrap items-center rounded-md border border-input focus-within:outline-none focus-within:ring-1 focus-within:ring-ring">
        <Select
          onValueChange={(value: string) => setCountry(value as CountryIso2)}
          defaultValue={country.iso2}
          value={country.iso2}
        >
          <SelectTrigger
            tabIndex={-1}
            className="flex w-auto items-center rounded-none border-r border-transparent border-r-input shadow-none focus:ring-0 focus:ring-transparent"
            type="button"
          >
            <FlagImage iso2={country.iso2} className="mr-2 h-5 w-5" />
          </SelectTrigger>
          <SelectContent>
            {defaultCountries.map((c) => {
              const country = parseCountry(c);
              return (
                <SelectItem key={country.iso2} value={country.iso2}>
                  <div className="flex items-center gap-2">
                    <FlagImage iso2={country.iso2} className="h-5 w-5" />
                    <span>{country.name}</span>
                    <span>{country.dialCode}</span>
                  </div>
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>

        <Input
          type="text"
          value={inputValue}
          onChange={handlePhoneValueChange}
          ref={inputRef}
          className="flex h-10 w-full flex-1 rounded-md border-none bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50"
          {...props}
        />
      </div>
    );
  }
);
PhoneInput.displayName = "PhoneInput";
