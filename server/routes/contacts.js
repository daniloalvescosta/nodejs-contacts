import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import Contact from '../models/Contact.js';
import { authMiddleware } from '../middleware/auth.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadsDir = path.join(__dirname, '..', '..', 'uploads');

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${crypto.randomUUID()}${ext}`);
  }
});

const upload = multer({
  storage,
  fileFilter: (_req, file, cb) => {
    const allowed = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
    cb(null, allowed.includes(path.extname(file.originalname).toLowerCase()));
  },
  limits: { fileSize: 5 * 1024 * 1024 }
});

const router = Router();

function handleValidationError(error, res) {
  if (error.name === 'SequelizeValidationError') {
    const errors = {};
    error.errors.forEach(e => { errors[e.path] = e.message; });
    return res.status(400).json({ errors });
  }

  if (error.name === 'SequelizeUniqueConstraintError') {
    const errors = {};
    error.errors.forEach(e => {
      errors[e.path] = `This ${e.path} is already in use`;
    });
    return res.status(409).json({ errors });
  }

  return null;
}

function removeFile(filename) {
  if (filename) {
    fs.unlink(path.join(uploadsDir, filename), () => {});
  }
}

router.get('/', async (_req, res) => {
  try {
    const contacts = await Contact.findAll({ order: [['name', 'ASC']] });
    res.json(contacts);
  } catch {
    res.status(500).json({ error: 'Failed to fetch contacts' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const contact = await Contact.findByPk(req.params.id);

    if (!contact) {
      return res.status(404).json({ error: 'Contact not found' });
    }

    res.json(contact);
  } catch {
    res.status(500).json({ error: 'Failed to fetch contact' });
  }
});

router.post('/', authMiddleware, upload.single('picture'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ errors: { picture: 'Picture is required' } });
    }

    const contact = await Contact.create({
      name: req.body.name,
      contact: req.body.contact,
      email: req.body.email,
      picture: req.file.filename
    });

    res.status(201).json(contact);
  } catch (error) {
    if (req.file) removeFile(req.file.filename);

    const handled = handleValidationError(error, res);
    if (handled) return;

    res.status(500).json({ error: 'Failed to create contact' });
  }
});

router.put('/:id', authMiddleware, upload.single('picture'), async (req, res) => {
  try {
    const contact = await Contact.findByPk(req.params.id);

    if (!contact) {
      return res.status(404).json({ error: 'Contact not found' });
    }

    const updateData = {
      name: req.body.name,
      contact: req.body.contact,
      email: req.body.email
    };

    if (req.file) {
      removeFile(contact.picture);
      updateData.picture = req.file.filename;
    }

    await contact.update(updateData);
    res.json(contact);
  } catch (error) {
    if (req.file) removeFile(req.file.filename);

    const handled = handleValidationError(error, res);
    if (handled) return;

    res.status(500).json({ error: 'Failed to update contact' });
  }
});

router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const contact = await Contact.findByPk(req.params.id);

    if (!contact) {
      return res.status(404).json({ error: 'Contact not found' });
    }

    removeFile(contact.picture);
    await contact.destroy();
    res.status(204).end();
  } catch {
    res.status(500).json({ error: 'Failed to delete contact' });
  }
});

export default router;
