const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    title: {
      type: String,
      required: [true, 'Please add a task title'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters long'],
      maxlength: [100, 'Title cannot be more than 100 characters'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, 'Description cannot be more than 1000 characters'],
    },
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High', 'Urgent'],
      default: 'Medium',
    },
    status: {
      type: String,
      enum: ['Pending', 'In Progress', 'Completed', 'Archived'],
      default: 'Pending',
    },
    category: {
      type: String,
      enum: ['Work', 'Personal', 'Study', 'Shopping', 'Health', 'Finance', 'Others'],
      default: 'Others',
    },
    tags: {
      type: [String],
      default: [],
    },
    subtasks: {
      type: [{
        title: {
          type: String,
          required: true,
          trim: true
        },
        isCompleted: {
          type: Boolean,
          default: false
        }
      }],
      default: []
    },
    estimatedTime: {
      type: Number, // in minutes
      min: [0, 'Estimated time cannot be negative'],
    },
    dueDate: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Task', taskSchema);
