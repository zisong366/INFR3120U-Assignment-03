const express = require('express');
const router = express.Router();

// Import assignment controller
const assignmentController = require('../controllers/assignment');

// Display all assignments
router.get('/', assignmentController.list);

// Display Add Assignment page
router.get('/add', assignmentController.showAdd);

// Process Add Assignment form
router.post('/add', assignmentController.create);

// Display Edit Assignment page
router.get('/edit/:id', assignmentController.showEdit);

// Update an existing assignment 
router.post('/edit/:id', assignmentController.update);

// Display edit assignment page
router.get('/edit/:id', assignmentController.displayEdit);

// Process edit assignment form
router.post('edit/:id', assignmentController.processEdit);

// Delete an assignment
router.post('/delete/:id', assignmentController.delete);

module.exports = router;