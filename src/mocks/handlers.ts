import { http, HttpResponse, delay } from 'msw';
import { db } from './db';
import { getSimulateError } from './errorFlag';
import type { TaskDraft, UpdateTaskPatch } from '../types/task';

const BASE = '/api/tasks';

/** Random network latency so loading/skeleton states are visible. */
function latency(): number {
  return 350 + Math.floor(Math.random() * 400);
}

function networkError() {
  return HttpResponse.json(
    { message: 'Network error — could not reach the server.' },
    { status: 500 },
  );
}

const notFound = HttpResponse.json({ message: 'Task not found.' }, { status: 404 });

export const handlers = [
  http.get(BASE, async () => {
    await delay(latency());
    if (getSimulateError()) return networkError();
    return HttpResponse.json(db.list());
  }),

  http.get(`${BASE}/:id`, async ({ params }) => {
    await delay(latency());
    if (getSimulateError()) return networkError();
    const task = db.get(String(params.id));
    return task ? HttpResponse.json(task) : notFound;
  }),

  http.post(BASE, async ({ request }) => {
    await delay(latency());
    if (getSimulateError()) return networkError();
    const draft = (await request.json()) as TaskDraft;
    return HttpResponse.json(db.create(draft), { status: 201 });
  }),

  http.put(`${BASE}/:id`, async ({ request, params }) => {
    await delay(latency());
    if (getSimulateError()) return networkError();
    const patch = (await request.json()) as UpdateTaskPatch;
    const updated = db.update(String(params.id), patch);
    return updated ? HttpResponse.json(updated) : notFound;
  }),

  http.delete(`${BASE}/:id`, async ({ params }) => {
    await delay(latency());
    if (getSimulateError()) return networkError();
    const ok = db.remove(String(params.id));
    return ok ? new HttpResponse(null, { status: 204 }) : notFound;
  }),
];
