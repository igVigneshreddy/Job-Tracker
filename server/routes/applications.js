const express = require('express');
const mongoose = require('mongoose');
const Application = require('../models/Application');

const router = express.Router();
const allowedFields = [
  'company',
  'role',
  'status',
  'appliedDate',
  'jobUrl',
  'notes',
];
const statuses = ['Applied', 'Interview', 'Offer', 'Rejected'];

function pickAllowedFields(body) {
  return Object.fromEntries(
    allowedFields
      .filter((field) => Object.prototype.hasOwnProperty.call(body, field))
      .map((field) => [field, body[field]])
  );
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function asyncHandler(handler) {
  return (req, res, next) => {
    Promise.resolve(handler(req, res, next)).catch(next);
  };
}

// Keep this route before /:id so "stats" is never treated as an ID.
router.get(
  '/stats',
  asyncHandler(async (_req, res) => {
    const groups = await Application.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);
    const stats = { total: 0, Applied: 0, Interview: 0, Offer: 0, Rejected: 0 };

    for (const group of groups) {
      if (statuses.includes(group._id)) {
        stats[group._id] = group.count;
        stats.total += group.count;
      }
    }

    // Applied is cumulative: changing an application's stage does not remove it.
    stats.Applied = stats.total;

    res.json(stats);
  })
);

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const filter = {};
    const { status, search } = req.query;

    if (status && status !== 'All') {
      filter.status = status;
    }

    if (search) {
      const matcher = new RegExp(escapeRegex(search), 'i');
      filter.$or = [{ company: matcher }, { role: matcher }];
    }

    const applications = await Application.find(filter).sort({
      appliedDate: -1,
      createdAt: -1,
    });
    res.json(applications);
  })
);

router.post(
  '/',
  asyncHandler(async (req, res) => {
    const application = await Application.create(pickAllowedFields(req.body));
    res.status(201).json(application);
  })
);

router.put(
  '/:id',
  asyncHandler(async (req, res) => {
    const application = await Application.findByIdAndUpdate(
      req.params.id,
      pickAllowedFields(req.body),
      { new: true, runValidators: true }
    );

    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    res.json(application);
  })
);

router.delete(
  '/:id',
  asyncHandler(async (req, res) => {
    const application = await Application.findByIdAndDelete(req.params.id);

    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    res.json({ message: 'Application deleted', id: application.id });
  })
);

module.exports = router;
