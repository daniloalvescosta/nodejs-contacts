import { describe, it, expect, beforeAll, afterAll, afterEach } from 'vitest';
import request from 'supertest';
import fs from 'fs';
import path from 'path';
import { app, initialize } from '../server/index.js';
import sequelize from '../server/database.js';
import Contact from '../server/models/Contact.js';

let token;
const testImagePath = path.join(process.cwd(), 'tests', 'test.jpg');
const createdIds = [];

beforeAll(async () => {
  await initialize();

  fs.writeFileSync(testImagePath, Buffer.from([0xFF, 0xD8, 0xFF, 0xE0, 0x00, 0x10, 0x4A, 0x46, 0x49, 0x46, 0x00, 0x01, 0x01, 0x00, 0x00, 0x01, 0x00, 0x01, 0x00, 0x00, 0xFF, 0xD9]));

  const res = await request(app)
    .post('/auth/login')
    .send({ username: 'admin', password: 'admin123' });

  token = res.body.token;
});

afterEach(async () => {
  for (const id of createdIds) {
    await Contact.destroy({ where: { id } }).catch(() => {});
  }
  createdIds.length = 0;
});

afterAll(async () => {
  if (fs.existsSync(testImagePath)) fs.unlinkSync(testImagePath);
  await sequelize.close();
});

describe('POST /contacts - validation', () => {
  it('rejects name shorter than 5 characters', async () => {
    const res = await request(app)
      .post('/contacts')
      .set('Authorization', `Bearer ${token}`)
      .field('name', 'abc')
      .field('contact', '123456789')
      .field('email', 'short-name@test.com')
      .attach('picture', testImagePath);

    expect(res.status).toBe(400);
    expect(res.body.errors).toHaveProperty('name');
  });

  it('rejects empty name', async () => {
    const res = await request(app)
      .post('/contacts')
      .set('Authorization', `Bearer ${token}`)
      .field('name', '')
      .field('contact', '123456789')
      .field('email', 'empty-name@test.com')
      .attach('picture', testImagePath);

    expect(res.status).toBe(400);
    expect(res.body.errors).toHaveProperty('name');
  });

  it('rejects contact with less than 9 digits', async () => {
    const res = await request(app)
      .post('/contacts')
      .set('Authorization', `Bearer ${token}`)
      .field('name', 'Valid Name')
      .field('contact', '12345')
      .field('email', 'short-contact@test.com')
      .attach('picture', testImagePath);

    expect(res.status).toBe(400);
    expect(res.body.errors).toHaveProperty('contact');
  });

  it('rejects contact with letters', async () => {
    const res = await request(app)
      .post('/contacts')
      .set('Authorization', `Bearer ${token}`)
      .field('name', 'Valid Name')
      .field('contact', 'abcdefghi')
      .field('email', 'letter-contact@test.com')
      .attach('picture', testImagePath);

    expect(res.status).toBe(400);
    expect(res.body.errors).toHaveProperty('contact');
  });

  it('rejects invalid email', async () => {
    const res = await request(app)
      .post('/contacts')
      .set('Authorization', `Bearer ${token}`)
      .field('name', 'Valid Name')
      .field('contact', '123456789')
      .field('email', 'not-an-email')
      .attach('picture', testImagePath);

    expect(res.status).toBe(400);
    expect(res.body.errors).toHaveProperty('email');
  });

  it('rejects missing picture', async () => {
    const res = await request(app)
      .post('/contacts')
      .set('Authorization', `Bearer ${token}`)
      .field('name', 'Valid Name')
      .field('contact', '123456789')
      .field('email', 'no-pic@test.com');

    expect(res.status).toBe(400);
    expect(res.body.errors).toHaveProperty('picture');
  });

  it('rejects duplicate contact number', async () => {
    const first = await request(app)
      .post('/contacts')
      .set('Authorization', `Bearer ${token}`)
      .field('name', 'First Person')
      .field('contact', '999888777')
      .field('email', 'first-dup@test.com')
      .attach('picture', testImagePath);

    createdIds.push(first.body.id);

    const res = await request(app)
      .post('/contacts')
      .set('Authorization', `Bearer ${token}`)
      .field('name', 'Second Person')
      .field('contact', '999888777')
      .field('email', 'second-dup@test.com')
      .attach('picture', testImagePath);

    expect(res.status).toBe(409);
    expect(res.body.errors).toHaveProperty('contact');
  });

  it('rejects duplicate email', async () => {
    const first = await request(app)
      .post('/contacts')
      .set('Authorization', `Bearer ${token}`)
      .field('name', 'First Person')
      .field('contact', '888777666')
      .field('email', 'duplicate@test.com')
      .attach('picture', testImagePath);

    createdIds.push(first.body.id);

    const res = await request(app)
      .post('/contacts')
      .set('Authorization', `Bearer ${token}`)
      .field('name', 'Second Person')
      .field('contact', '777666555')
      .field('email', 'duplicate@test.com')
      .attach('picture', testImagePath);

    expect(res.status).toBe(409);
    expect(res.body.errors).toHaveProperty('email');
  });

  it('requires authentication', async () => {
    const res = await request(app)
      .post('/contacts')
      .field('name', 'Valid Name')
      .field('contact', '123456789')
      .field('email', 'noauth@test.com')
      .attach('picture', testImagePath);

    expect(res.status).toBe(401);
  });
});

describe('PUT /contacts/:id - validation', () => {
  let testContactId;

  beforeAll(async () => {
    const res = await request(app)
      .post('/contacts')
      .set('Authorization', `Bearer ${token}`)
      .field('name', 'Edit Target')
      .field('contact', '111222333')
      .field('email', 'edit-target@test.com')
      .attach('picture', testImagePath);

    testContactId = res.body.id;
  });

  afterAll(async () => {
    await Contact.destroy({ where: { id: testContactId } }).catch(() => {});
  });

  it('rejects name shorter than 5 characters on edit', async () => {
    const res = await request(app)
      .put(`/contacts/${testContactId}`)
      .set('Authorization', `Bearer ${token}`)
      .field('name', 'abc')
      .field('contact', '111222333')
      .field('email', 'edit-target@test.com');

    expect(res.status).toBe(400);
    expect(res.body.errors).toHaveProperty('name');
  });

  it('rejects invalid contact on edit', async () => {
    const res = await request(app)
      .put(`/contacts/${testContactId}`)
      .set('Authorization', `Bearer ${token}`)
      .field('name', 'Edit Target')
      .field('contact', '12345')
      .field('email', 'edit-target@test.com');

    expect(res.status).toBe(400);
    expect(res.body.errors).toHaveProperty('contact');
  });

  it('rejects invalid email on edit', async () => {
    const res = await request(app)
      .put(`/contacts/${testContactId}`)
      .set('Authorization', `Bearer ${token}`)
      .field('name', 'Edit Target')
      .field('contact', '111222333')
      .field('email', 'invalid');

    expect(res.status).toBe(400);
    expect(res.body.errors).toHaveProperty('email');
  });

  it('requires authentication on edit', async () => {
    const res = await request(app)
      .put(`/contacts/${testContactId}`)
      .field('name', 'Edit Target')
      .field('contact', '111222333')
      .field('email', 'edit-target@test.com');

    expect(res.status).toBe(401);
  });
});
