import request from 'supertest';
import app from '../src/app.js';
import { sequelize } from '../src/models/index.js';
import OrganisasiModel from '../src/models/organisasi.model.js';

const sampleInput = {
  namaOrganisasi: 'BEM FE',
};

describe('Organisasi API', () => {
  beforeEach(async () => {
    await OrganisasiModel.destroy({ truncate: true, cascade: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it('creates an organisasi', async () => {
    const res = await request(app).post('/api/organisasi').send(sampleInput);

    expect(res.status).toBe(201);
    expect(res.body.namaOrganisasi).toBe('BEM FE');
  });

  it('rejects missing namaOrganisasi', async () => {
    const res = await request(app).post('/api/organisasi').send({});

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/Nama organisasi is required/);
  });

  it('rejects duplicate namaOrganisasi', async () => {
    await request(app).post('/api/organisasi').send(sampleInput);

    const res = await request(app).post('/api/organisasi').send(sampleInput);

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/already registered/);
  });

  it('lists organisasi', async () => {
    await request(app).post('/api/organisasi').send(sampleInput);

    const res = await request(app).get('/api/organisasi');

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
  });

  it('gets an organisasi by id', async () => {
    const created = await request(app)
      .post('/api/organisasi')
      .send(sampleInput);

    const res = await request(app).get(`/api/organisasi/${created.body.id}`);

    expect(res.status).toBe(200);
    expect(res.body.namaOrganisasi).toBe(sampleInput.namaOrganisasi);
  });

  it('returns 404 for a non-existent id', async () => {
    const res = await request(app).get('/api/organisasi/999999');

    expect(res.status).toBe(404);
  });

  it('updates an organisasi', async () => {
    const created = await request(app)
      .post('/api/organisasi')
      .send(sampleInput);

    const res = await request(app)
      .patch(`/api/organisasi/${created.body.id}`)
      .send({ namaOrganisasi: 'BEM FT' });

    expect(res.status).toBe(200);
    expect(res.body.namaOrganisasi).toBe('BEM FT');
  });

  it('deletes an organisasi', async () => {
    const created = await request(app)
      .post('/api/organisasi')
      .send(sampleInput);

    const res = await request(app).delete(
      `/api/organisasi/${created.body.id}`
    );

    expect(res.status).toBe(200);
    expect(res.body.message).toBe('Organisasi BEM FE successfully deleted.');
  });

  it('returns 404 when deleting a non-existent id', async () => {
    const res = await request(app).delete('/api/organisasi/999999');

    expect(res.status).toBe(404);
  });
});
