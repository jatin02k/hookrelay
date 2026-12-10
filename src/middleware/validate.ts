import type { RequestHandler } from "express";
import type { ZodType } from "zod";

export const validateBody = (schema:ZodType): RequestHandler =>{
    return (req,res,next)=>{
        const parsedSchema = schema.safeParse(req.body);

        if(!parsedSchema.success){
            return res.status(400).json({
              error: {
                message: "Validation failed",
                issues: parsedSchema.error.issues,
              },
            });
        }
        req.body = parsedSchema.data;
        next();
    }
}