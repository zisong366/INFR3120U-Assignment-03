const Assignment = require('../models/assignment');

// Display all assignments and summary counts
exports.list = async function(req, res) {
    try {
        const assignments = await Assignment.find();

        const total = assignments.length;

        const pending = await Assignment.countDocuments({
            status: 'Pending'
        });

        const inProgress = await Assignment.countDocuments({
            status: 'In Progress'
        });

        const completed = await Assignment.countDocuments({
            status: 'Completed'
        });

        res.render('assignments', {
            assignments: assignments,
            total: total,
            pending: pending,
            inProgress: inProgress,
            completed: completed
        });

    } catch (error) {
        console.error(error);
        res.status(500).send('Error retrieving assignments');
    }
};

// Display the Add Assignment page
exports.showAdd = function(req, res) {
    res.render('add');
};

// Create a new assignment
exports.create = async function(req, res) {
    try {
        const assignment = new Assignment({
            title: req.body.title,
            course: req.body.course,
            dueDate: req.body.dueDate,
            description: req.body.description,
            status: req.body.status
        });

        await assignment.save();

        res.redirect('/assignments');
    } catch (error) {
        console.error(error);
        res.status(500).send('Error adding assignment');
    }
};

// Display a Edit Assignment page
exports.showEdit = async function(req, res) {
    try {
        const assignment = await Assignment.findById(req.params.id);

        if(!assignment) {
            return res.status(404).send('Assignment not found');
        }

        res.render('edit', {
            assignment: assignment
        });

    } catch (error) {
        console.error(error);
        res.status(500).send('Error retrieving assignment');
    }
};

// Update an existing assignment
exports.update = async function(req, res) {
    try {
        const assignment = await Assignment.findByIdAndUpdate(
            req.params.id,
            {
                title: req.body.title,
                course: req.body.course,
                dueDate: req.body.dueDate,
                description: req.body.description,
                status: req.body.status
            },
            {runValidators: true}
        );

        if(!assignment){
            return res.status(404).send('Assignment not found');
        }

        res.direct('/assignments');
    } catch (error) {
        console.error(error);
        res.status(500).send('Error updating assignment');
    }
};

// Display edit assignment page
exports.displayEdit = async function (req, res) {
    try {
        const assignment = await Assignment.findById(req.params.id);  

        if(!assignment) {
            return res.status(404).send('Assignment not found');
        }

        res.render('edit', {
            assignment: assignment
        });

    } catch (error) {
        console.error(error);
        res.status(500).send('Error retrieving assignment');
    }
};

// Process edit assignment form
exports.processEdit = async function(req, res) {
    try {
        const assignment = await Assignment.findByIdAndUpdate(
            req.params.id,
            {
                title: req.body.title,
                course: req.body.course,
                dueDate: req.body.dueDate,
                description: req.body.description,
                status: req.body.status
            },
            {runValidators:true}
        );

        if(!assignment) {
            return res.status(404).send('Assignment not found');
        }

        res.redirect('/assignments');
    } catch (error) {
        console.error(error);
        res.status(500).send('Error updating assignment');
    }
};

// Delete an assignment
exports.delete = async function(req, res) {
    try {
        await Assignment.findByIdAndDelete(req.params.id);

        res.redirect('/assignments');
    } catch (error) {
        console.error(error);
        res.status(500).send('Error deleting assignment');
    }
};
