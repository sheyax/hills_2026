import { rooms } from "../content/rooms";
import { toDateInput } from "./format";

export type BookingKind = "overnight" | "day-pass";

export interface BookingFields {
  name: string;
  email: string;
  phone: string;
  adults: number;
  children: number;
}

export interface OvernightBooking extends BookingFields {
  kind: "overnight";
  checkIn: string;
  checkOut: string;
  roomSlug: string;
}

export interface DayPassBooking extends BookingFields {
  kind: "day-pass";
  visitDate: string;
  addOns: string[];
}

export type BookingRequest = OvernightBooking | DayPassBooking;

export type BookingErrors = Partial<Record<string, string>>;

export interface BookingResult {
  reference: string;
  kind: BookingKind;
  receivedAt: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+()\d][\d\s()-]{6,}$/;

const parseIsoDate = (value: string): Date | undefined => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  const date = new Date(`${value}T12:00:00`);
  return Number.isNaN(date.getTime()) ? undefined : date;
};

const daysBetween = (from: string, to: string): number => {
  const start = parseIsoDate(from);
  const end = parseIsoDate(to);
  if (!start || !end) return 0;
  return Math.round((end.getTime() - start.getTime()) / 86_400_000);
};

export const validateBooking = (
  input: BookingRequest,
  today: Date = new Date(),
): BookingErrors => {
  const errors: BookingErrors = {};
  const todayIso = toDateInput(today);

  if (!input.name.trim()) errors.name = "Enter the lead guest's name.";
  if (!input.email.trim()) errors.email = "Enter an email address.";
  else if (!EMAIL_PATTERN.test(input.email.trim()))
    errors.email = "Enter a valid email address, for example name@example.com.";
  if (!input.phone.trim()) errors.phone = "Enter a phone number.";
  else if (!PHONE_PATTERN.test(input.phone.trim()))
    errors.phone = "Enter a phone number with at least 7 digits.";

  if (!Number.isInteger(input.adults) || input.adults < 1)
    errors.adults = "At least one adult is required.";
  if (!Number.isInteger(input.children) || input.children < 0)
    errors.children = "Children cannot be a negative number.";

  if (input.kind === "overnight") {
    if (!parseIsoDate(input.checkIn)) errors.checkIn = "Choose a check-in date.";
    else if (input.checkIn < todayIso)
      errors.checkIn = "Check-in cannot be in the past.";

    if (!parseIsoDate(input.checkOut))
      errors.checkOut = "Choose a check-out date.";
    else if (parseIsoDate(input.checkIn) && input.checkOut <= input.checkIn)
      errors.checkOut = "Check-out must be after check-in.";

    if (daysBetween(input.checkIn, input.checkOut) > 30)
      errors.checkOut = "Demo bookings can run for at most 30 nights.";

    if (input.roomSlug !== "no-preference" && !rooms.some((room) => room.slug === input.roomSlug))
      errors.roomSlug = "Choose a room from the list.";
  } else {
    if (!parseIsoDate(input.visitDate))
      errors.visitDate = "Choose a visit date.";
    else if (input.visitDate < todayIso)
      errors.visitDate = "The visit date cannot be in the past.";
  }

  const totalGuests = input.adults + input.children;
  if (totalGuests > 30)
    errors.adults = "This demo handles up to 30 guests; contact us for larger groups.";

  return errors;
};

/**
 * The single place a real booking service should replace.
 * Returns a reference for the confirmation screen and sends nothing.
 */
export const submitBooking = (input: BookingRequest): BookingResult => {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const prefix = input.kind === "overnight" ? "HV-O" : "HV-D";
  return {
    reference: `${prefix}-${stamp}`,
    kind: input.kind,
    receivedAt: new Date().toISOString(),
  };
};
