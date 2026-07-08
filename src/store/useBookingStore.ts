import { create } from 'zustand'

export type EventType =
  | 'Wedding'
  | 'Birthday'
  | 'Bachelor Party'
  | 'Bachelorette Party'
  | 'Corporate Event'
  | 'Community Event'
  | 'Private Event'
  | 'School Event'
  | 'Charity Event'
  | 'Festival'
  | 'Sports Event'

export type PackageType = 'red' | 'white' | 'blue' | 'custom'

export interface BookingData {
  eventType: EventType | ''
  packageType: PackageType | ''
  customHours: number // Only relevant if packageType is 'custom' or exceeding 6 hours
  date: string
  timeSlot: string
  location: string
  guestsCount: number
  extraHours: number // Extra hours added on top of a package (e.g., adding 1 hour to white package)
  specialRequests: string
  fullName: string
  email: string
  phone: string
}

interface BookingState {
  currentStep: number
  data: BookingData
  pricing: {
    basePrice: number
    extraHoursPrice: number
    totalPrice: number
    depositPrice: number
    dueAtSetup: number
  }
  setStep: (step: number) => void
  nextStep: () => void
  prevStep: () => void
  updateData: (fields: Partial<BookingData>) => void
  resetBooking: () => void
}

const calculatePricing = (packageType: PackageType | '', customHours: number, extraHours: number) => {
  let basePrice = 0
  let extraHoursPrice = 0

  if (packageType === 'red') {
    basePrice = 400
    extraHoursPrice = extraHours * 100
  } else if (packageType === 'white') {
    basePrice = 600
    extraHoursPrice = extraHours * 100
  } else if (packageType === 'blue') {
    basePrice = 800
    extraHoursPrice = extraHours * 100
  } else if (packageType === 'custom') {
    // Custom package: base 6 hours for $800 + $100 for each hour above 6
    basePrice = 800
    const additionalHours = Math.max(0, customHours - 6)
    extraHoursPrice = additionalHours * 100
  }

  const totalPrice = basePrice + extraHoursPrice
  const depositPrice = 150 // Standard deposit according to the flyer
  const dueAtSetup = Math.max(0, totalPrice - depositPrice)

  return {
    basePrice,
    extraHoursPrice,
    totalPrice,
    depositPrice,
    dueAtSetup,
  }
}

export const useBookingStore = create<BookingState>((set) => ({
  currentStep: 1,
  data: {
    eventType: '',
    packageType: '',
    customHours: 7, // Default custom hours is 7 if chosen
    date: '',
    timeSlot: '',
    location: '',
    guestsCount: 10,
    extraHours: 0,
    specialRequests: '',
    fullName: '',
    email: '',
    phone: '',
  },
  pricing: {
    basePrice: 0,
    extraHoursPrice: 0,
    totalPrice: 0,
    depositPrice: 0,
    dueAtSetup: 0,
  },
  setStep: (step) => set({ currentStep: step }),
  nextStep: () => set((state) => ({ currentStep: Math.min(state.currentStep + 1, 6) })),
  prevStep: () => set((state) => ({ currentStep: Math.max(state.currentStep - 1, 1) })),
  updateData: (fields) => {
    set((state) => {
      const newData = { ...state.data, ...fields }
      const newPricing = calculatePricing(
        newData.packageType,
        newData.customHours,
        newData.extraHours
      )
      return {
        data: newData,
        pricing: newPricing,
      }
    })
  },
  resetBooking: () =>
    set({
      currentStep: 1,
      data: {
        eventType: '',
        packageType: '',
        customHours: 7,
        date: '',
        timeSlot: '',
        location: '',
        guestsCount: 10,
        extraHours: 0,
        specialRequests: '',
        fullName: '',
        email: '',
        phone: '',
      },
      pricing: {
        basePrice: 0,
        extraHoursPrice: 0,
        totalPrice: 0,
        depositPrice: 0,
        dueAtSetup: 0,
      },
    }),
}))
