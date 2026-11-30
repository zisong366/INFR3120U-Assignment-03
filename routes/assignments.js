const express = require('express');
const router = express.Router();
const ensureAuthenticated = require('../middleware/auth');

// Import assignment controller
const assignmentController = require('../controllers/assignment');

// Display all assignments
router.get('/', assignmentController.list);

// Display Add Assignment page
router.get('/add', ensureAuthenticated, assignmentController.showAdd);

// Process Add Assignment form
router.post('/add', ensureAuthenticated, assignmentController.create);

// Display Edit Assignment page
router.get('/edit/:id', ensureAuthenticated, assignmentController.showEdit);

// Update an existing assignment
router.post('/edit/:id', ensureAuthenticated, assignmentController.update);

// Delete an assignment
router.post('/delete/:id', ensureAuthenticated, assignmentController.delete);

module.exports = router;