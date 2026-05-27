import { Router, type IRouter } from "express";
import { eq, sql } from "drizzle-orm";
import { db, idososTable } from "@workspace/db";
import {
  CreateIdosoBody,
  UpdateIdosoBody,
  GetIdosoParams,
  UpdateIdosoParams,
  DeleteIdosoParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/idosos", async (req, res): Promise<void> => {
  const idosos = await db.select().from(idososTable).orderBy(idososTable.id);
  res.json(idosos);
});

router.get("/idosos/stats", async (req, res): Promise<void> => {
  const [stats] = await db
    .select({
      total:            sql<number>`count(*)::int`,
      comComorbidades:  sql<number>`count(*) filter (where comorbidades is not null and comorbidades <> '')::int`,
      comRestricoes:    sql<number>`count(*) filter (where restricoes is not null and restricoes <> '')::int`,
      idadeMedia:       sql<number>`round(avg(idade)::numeric, 1)`,
    })
    .from(idososTable);

  res.json({
    total:           stats.total ?? 0,
    comComorbidades: stats.comComorbidades ?? 0,
    comRestricoes:   stats.comRestricoes ?? 0,
    idadeMedia:      stats.idadeMedia ?? 0,
  });
});

router.get("/idosos/:id", async (req, res): Promise<void> => {
  const params = GetIdosoParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [idoso] = await db
    .select()
    .from(idososTable)
    .where(eq(idososTable.id, params.data.id));

  if (!idoso) {
    res.status(404).json({ error: "Idoso não encontrado" });
    return;
  }

  res.json(idoso);
});

router.post("/idosos", async (req, res): Promise<void> => {
  const parsed = CreateIdosoBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [idoso] = await db
    .insert(idososTable)
    .values(parsed.data)
    .returning();

  res.status(201).json(idoso);
});

router.put("/idosos/:id", async (req, res): Promise<void> => {
  const params = UpdateIdosoParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdateIdosoBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [idoso] = await db
    .update(idososTable)
    .set(parsed.data)
    .where(eq(idososTable.id, params.data.id))
    .returning();

  if (!idoso) {
    res.status(404).json({ error: "Idoso não encontrado" });
    return;
  }

  res.json(idoso);
});

router.delete("/idosos/:id", async (req, res): Promise<void> => {
  const params = DeleteIdosoParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [idoso] = await db
    .delete(idososTable)
    .where(eq(idososTable.id, params.data.id))
    .returning();

  if (!idoso) {
    res.status(404).json({ error: "Idoso não encontrado" });
    return;
  }

  res.json({ message: `Idoso com ID ${params.data.id} removido com sucesso.` });
});

export default router;
