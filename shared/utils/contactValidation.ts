import { z } from 'zod'

export const CONTACT_MESSAGE_MAX_LENGTH = 2000

const allowedServices = [
  'Ashensor Pasagjerësh (Elektrik / Hidraulik)',
  'Ashensor Mallrash / Platformë',
  'Ashensor Makinash',
  'Ashensor Vilash (Homelift)',
  'Platformë Ngjitëse (Stairlift)',
  'Shkallë dhe Tapete Lëvizëse',
  'Ashensor Industrial',
  'Shërbim Instalimi',
  'Kontratë Mirëmbajtjeje 24/7',
  'Modernizim Ashensori Ekzistues',
  'Pjesë Këmbimi Origjinale',
  'Passenger Elevator (Electric / Hydraulic)',
  'Freight Elevator / Platform',
  'Car Elevator',
  'Home Elevator (Home Lift)',
  'Stairlift',
  'Escalators and Moving Walkways',
  'Industrial Elevator',
  'Installation Service',
  '24/7 Maintenance Contract',
  'Existing Elevator Modernization',
  'Original Spare Parts',
] as const

export interface ContactValidationMessages {
  nameMin: string
  nameMax: string
  emailInvalid: string
  emailMax: string
  phoneMin: string
  phoneMax: string
  phoneInvalid: string
  subject: string
  messageMin: string
  messageMax: string
}

export function createContactFormSchema(messages: ContactValidationMessages) {
  return z.object({
    name: z.string().trim().min(2, messages.nameMin).max(120, messages.nameMax),
    email: z.string().trim().toLowerCase().email(messages.emailInvalid).max(254, messages.emailMax),
    phone: z.string().trim()
      .min(7, messages.phoneMin)
      .max(20, messages.phoneMax)
      .regex(/^(?=(?:.*\d){7,})[+\d\s().-]+$/, messages.phoneInvalid),
    subject: z.enum(allowedServices, { message: messages.subject }),
    message: z.string().trim().min(10, messages.messageMin).max(CONTACT_MESSAGE_MAX_LENGTH, messages.messageMax),
  })
}
