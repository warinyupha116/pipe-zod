import { z } from 'zod';


export const MenuCategoryEnum = z.enum([
  'main',
  'appetizer',
  'drink',
  'dessert',
]);

// 2. Schema สำหรับข้อมูลรายการอาหาร (Body)
export const menuSchema = z
  .object({
    name: z.string().trim().min(1).max(120),
    shop: z.string().trim().min(1).max(60),
    category: MenuCategoryEnum,
    price: z.number().int().min(10).max(500),
    spicyLevel: z.number().int().min(0).max(5),
  })
  
  .refine(
    (data) => {
      if (data.category === 'drink' || data.category === 'dessert') {
        return data.spicyLevel === 0;
      }
      return true;
    },
    
    {
      message:
        "หาก category เป็น 'drink' หรือ 'dessert' ค่า spicyLevel ต้องเป็น 0 เท่านั้น",
      path: ['spicyLevel'],
    },
  );

// 3. Schema สำหรับ Query String (GET /v1/menus)
export const listMenusQuerySchema = z.object({
  category: MenuCategoryEnum.optional(),
  maxPrice: z.coerce.number().int().min(0).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});
