import { z } from 'zod';

// 1. Enum สำหรับห้องประชุม
export const BookingRoomEnum = z.enum(['R301', 'R302', 'R401', 'R402']);

// 2. ตัวช่วยตรวจวันที่รูปแบบ YYYY-MM-DD และเช็กว่ามีอยู่จริงตามปฏิทิน
const dateYmdSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'รูปแบบวันที่ต้องเป็น YYYY-MM-DD')
  .refine((value) => {
    const [yearStr, monthStr, dayStr] = value.split('-');
    const year = Number(yearStr);
    const month = Number(monthStr);
    const day = Number(dayStr);

    const dateObj = new Date(Date.UTC(year, month - 1, day));
    return (
      dateObj.getUTCFullYear() === year &&
      dateObj.getUTCMonth() === month - 1 &&
      dateObj.getUTCDate() === day
    );
  }, 'วันที่ไม่มีอยู่จริงตามปฏิทิน');

// 3. Schema สำหรับข้อมูลการจองห้องประชุม (Body)
const BookingFieldsSchema = z.strictObject({
  room: BookingRoomEnum,
  bookingCode: z.string().trim().min(1).max(20),
  bookedBy: z.string().trim().min(1).max(100),
  date: dateYmdSchema,
  startHour: z.coerce.number().int().min(8).max(20),
  hours: z.coerce.number().int().min(1).max(4),
});

export const BookingScheduleSchema = z
  .strictObject({
    startHour: z.number().int().min(8).max(20),
    hours: z.number().int().min(1).max(4),
  })
  .refine((data) => data.startHour + data.hours <= 20, {
    message: 'เวลาสิ้นสุดการจองต้องไม่เกิน 20 นาฬิกา',
    path: ['hours'],
  });

export const CreateBookingSchema = BookingFieldsSchema.refine(
  (data) => data.startHour + data.hours <= 20,
  {
    message: 'เวลาสิ้นสุดการจองต้องไม่เกิน 20 นาฬิกา',
    path: ['hours'],
  },
);

export const UpdateBookingSchema = BookingFieldsSchema.partial()
  .strict()
  .refine(
    (data) =>
      data.startHour === undefined ||
      data.hours === undefined ||
      data.startHour + data.hours <= 20,
    {
      message: 'เวลาสิ้นสุดการจองต้องไม่เกิน 20 นาฬิกา',
      path: ['hours'],
    },
  )
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  });

// 4. Schema สำหรับ Query String (GET /v1/bookings)
export const listBookingsQuerySchema = z.object({
  room: BookingRoomEnum.optional(),
  date: dateYmdSchema.optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export const QueryBookingsSchema = z.strictObject({
  room: BookingRoomEnum.optional(),
  date: dateYmdSchema.optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export const SearchBookingsSchema = z.strictObject({
  q: z
    .string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export const bookingSchema = CreateBookingSchema;
export type CreateBookingDto = z.infer<typeof CreateBookingSchema>;
export type UpdateBookingDto = z.infer<typeof UpdateBookingSchema>;
export type QueryBookingsDto = z.infer<typeof QueryBookingsSchema>;
export type SearchBookingsDto = z.infer<typeof SearchBookingsSchema>;
