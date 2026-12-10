import { Router } from "express";
import { validateBody } from "../../middleware/validate.js";
import {
  createEndpointSchema,
  type CreateEndpointInput,
} from "./endpoint.schema.js";

const router = Router();

router.post("/", validateBody(createEndpointSchema), async (req, res) => {
  const data: CreateEndpointInput = req.body;

  return res.status(201).json({
    message: "Endpoint created",
    endpoint: data,
  });
});

export default router;