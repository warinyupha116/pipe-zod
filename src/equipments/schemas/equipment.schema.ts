import { z } from 'zod';


//กฎของหข้อมูล
export const EquipmentCategoryEnum = z.enum([
  'camera',
  'audio',
  'lighting',
  'laptop',
  'other',
]);

export const EquipmentStatusEnum = z.enum(['available', 'borrowed', 'repair']);


export const EquipmentFieldsSchema = z.object({  
    name: z 
      .string({ error: 'กรุณาระบุชื่ออุปกรณ์' })
      .trim()
      .min(1, 'ชื่ออุปกรณ์ต้องมีอย่างน้อย 1 อักขระ')
      .max(120, 'ชื่ออุปกรณ์ต้องไม่เกิน 120 อักขระ'),

    category: EquipmentCategoryEnum,

    status: EquipmentStatusEnum,

    pricePerDay: z
      .number({ error: 'ราคาต่อวันต้องเป็นตัวเลข' })
      .int('ราคาต่อวันต้องเป็นจำนวนเต็ม')
      .min(0, 'ราคาต่อวันต้องไม่ต่ำกว่า 0')
      .max(5000, 'ราคาต่อวันต้องไม่เกิน 5,000'),

    year: z
      .number({ error: 'ปีที่ผลิต/จัดซื้อต้องเป็นตัวเลข' })
      .int('ปีต้องเป็นจำนวนเต็ม')
      .min(2550, 'ปีต้องไม่ต่ำกว่า 2550')
      .max(2569, 'ปีต้องไม่เกิน 2569'),
  });

  //ตรวจข้อมูล
export const equipmentSchema = EquipmentFieldsSchema
 
  .refine(
    (data) => {
      if (data.status === 'repair') {
        return data.pricePerDay === 0;
      }
      return true;
    },
    {
      message: 'อุปกรณ์ที่กำลังซ่อม (repair) ต้องมี pricePerDay เป็น 0 เท่านั้น',
      path: ['pricePerDay'], 
    },
  );


export const listEquipmentsQuerySchema = z.object({ 
  category: EquipmentCategoryEnum.optional(),

  
  page: z.coerce 
    .number()
    .int('page ต้องเป็นจำนวนเต็ม')
    .min(1, 'page ต้องมีค่าขั้นต่ำ 1')
    .default(1),

  limit: z.coerce
    .number()
    .int('limit ต้องเป็นจำนวนเต็ม')
    .min(1, 'limit ต้องมีค่าขั้นต่ำ 1')
    .max(50, 'limit ต้องไม่เกิน 50')
    .default(10),
});


export const CreateEquipmentSchema = equipmentSchema;  

export const UpdateEquipmentSchema = EquipmentFieldsSchema
  .partial()
  .strict()
  .refine( //ซ่อมอุกรณ์ต้องpricePerDay 0 เท่านั้น
    (data) =>
      data.status !== 'repair' ||
      data.pricePerDay === undefined ||
      data.pricePerDay === 0,
    {
      message: 'อุปกรณ์ที่กำลังซ่อม (repair) ต้องมี pricePerDay เป็น 0 เท่านั้น',
      path: ['pricePerDay'],
    },
  )
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  });

export const QueryEquipmentSchema = listEquipmentsQuerySchema; 

export const SearchEquipmentSchema = z.object({
  q: z
    .string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});


export type CreateEquipmentDto = z.infer<typeof CreateEquipmentSchema>;
export type UpdateEquipmentDto = z.infer<typeof UpdateEquipmentSchema>;
export type QueryEquipmentDto = z.infer<typeof QueryEquipmentSchema>;
export type SearchEquipmentDto = z.infer<typeof SearchEquipmentSchema>;
export type EquipmentInput = z.infer<typeof equipmentSchema>;
export type ListEquipmentsQuery = z.infer<typeof listEquipmentsQuerySchema>;
export type EquipmentCategory = z.infer<typeof EquipmentCategoryEnum>;
