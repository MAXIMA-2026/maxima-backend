import request from 'supertest';
import app from '../src/app.js';
import { sequelize } from '../src/models/index.js';
import ExternalUserModel from '../src/models/externaluser.model.js';
import TicketExternal from '../src/models/ticketexternal.model.js';

const sampleExternalUser = {
  googleId: 'ticket-external-google-id',
  email: 'ticket-external-user@maxima.local',
  name: 'Ticket External User',
};

const sampleTicketInput = {
  name: 'External Ticket Holder',
  email: 'holder@maxima.local',
  whatsapp: '081234567890',
};

const createExternalUser = async (): Promise<ExternalUserModel> => {
  return ExternalUserModel.create(sampleExternalUser);
};

describe('External Ticket API', () => {
  beforeEach(async () => {
    await TicketExternal.destroy({ truncate: true, cascade: true });
    await ExternalUserModel.destroy({ truncate: true, cascade: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it('creates an external ticket', async () => {
    const externalUser = await createExternalUser();

    const res = await request(app)
      .post('/api/tickets/external')
      .send({ ...sampleTicketInput, externalUserId: externalUser.id });

    expect(res.status).toBe(201);
    expect(res.body.externalUserId).toBe(externalUser.id);
    expect(res.body.name).toBe(sampleTicketInput.name);
    expect(res.body.paidAt).toBeNull();
    expect(res.body.checkedInAt).toBeNull();
  });

  it('rejects invalid email', async () => {
    const externalUser = await createExternalUser();

    const res = await request(app)
      .post('/api/tickets/external')
      .send({
        ...sampleTicketInput,
        externalUserId: externalUser.id,
        email: 'not-an-email',
      });

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/valid email/);
  });

  it('lists external tickets with external user data', async () => {
    const externalUser = await createExternalUser();

    await request(app)
      .post('/api/tickets/external')
      .send({ ...sampleTicketInput, externalUserId: externalUser.id });

    const res = await request(app).get('/api/tickets/external');

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0].externalUser.id).toBe(externalUser.id);
  });

  it('gets an external ticket by id', async () => {
    const externalUser = await createExternalUser();
    const created = await request(app)
      .post('/api/tickets/external')
      .send({ ...sampleTicketInput, externalUserId: externalUser.id });

    const res = await request(app).get(
      `/api/tickets/external/${created.body.id}`,
    );

    expect(res.status).toBe(200);
    expect(res.body.id).toBe(created.body.id);
    expect(res.body.externalUser.id).toBe(externalUser.id);
  });

  it('manual payment sets paidAt', async () => {
    const externalUser = await createExternalUser();
    const created = await request(app)
      .post('/api/tickets/external')
      .send({ ...sampleTicketInput, externalUserId: externalUser.id });

    const res = await request(app).patch(
      `/api/tickets/external/${created.body.id}/manual-payment`,
    );

    expect(res.status).toBe(200);
    expect(res.body.paidAt).toEqual(expect.any(String));
    expect(res.body.externalUser.id).toBe(externalUser.id);
  });

  it('manual check-in sets checkedInAt', async () => {
    const externalUser = await createExternalUser();
    const created = await request(app)
      .post('/api/tickets/external')
      .send({ ...sampleTicketInput, externalUserId: externalUser.id });

    const res = await request(app).patch(
      `/api/tickets/external/${created.body.id}/manual-check-in`,
    );

    expect(res.status).toBe(200);
    expect(res.body.checkedInAt).toEqual(expect.any(String));
    expect(res.body.externalUser.id).toBe(externalUser.id);
  });

  it('deletes an external ticket', async () => {
    const externalUser = await createExternalUser();
    const created = await request(app)
      .post('/api/tickets/external')
      .send({ ...sampleTicketInput, externalUserId: externalUser.id });

    const res = await request(app).delete(
      `/api/tickets/external/${created.body.id}`,
    );

    expect(res.status).toBe(204);
  });

  it('returns 404 for a non-existent external ticket', async () => {
    const res = await request(app).get(
      '/api/tickets/external/00000000-0000-0000-0000-000000000000',
    );

    expect(res.status).toBe(404);
  });
});
