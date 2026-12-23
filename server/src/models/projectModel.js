
const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Project name is required.'],
      trim: true,
      minlength: 2,
      maxlength: 100
    },

    description: {
      type: String,
      trim: true,
      maxlength: 500,
      default: ''
    },

    color: {
      type: String,
      trim: true,
      default: '#6366f1'
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    }
  },
  {
    timestamps: true
  }
);

// Check whether a project belongs to a particular user
ProjectSchema.statics.isOwnedBy = async function (projectId, userId) {
  const project = await this.findOne({
    _id: projectId,
    owner: userId
  });

  return Boolean(project);
};

module.exports = mongoose.model('Project', ProjectSchema);
