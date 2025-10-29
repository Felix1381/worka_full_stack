import mongoose, { Model, Schema } from 'mongoose';
import { IProject } from '@/types';

const ProjectSchema = new Schema<IProject>(
  {
    title: {
      type: String,
      required: [true, 'Le titre est requis'],
      trim: true,
      maxlength: [200, 'Le titre ne peut pas dépasser 200 caractères'],
    },
    description: {
      type: String,
      required: [true, 'La description est requise'],
      maxlength: [5000, 'La description ne peut pas dépasser 5000 caractères'],
    },
    category: {
      type: String,
      required: [true, 'La catégorie est requise'],
    },
    skills: {
      type: [String],
      required: [true, 'Au moins une compétence est requise'],
      validate: {
        validator: function(v: string[]) {
          return v.length > 0;
        },
        message: 'Au moins une compétence est requise',
      },
    },
    budget: {
      min: {
        type: Number,
        required: [true, 'Le budget minimum est requis'],
        min: [0, 'Le budget minimum doit être positif'],
      },
      max: {
        type: Number,
        required: [true, 'Le budget maximum est requis'],
        min: [0, 'Le budget maximum doit être positif'],
        validate: {
          validator: function(this: IProject, value: number) {
            return value >= this.budget.min;
          },
          message: 'Le budget maximum doit être supérieur au minimum',
        },
      },
    },
    deadline: {
      type: Date,
      required: [true, 'La date limite est requise'],
      validate: {
        validator: function(v: Date) {
          return v > new Date();
        },
        message: 'La date limite doit être dans le futur',
      },
    },
    status: {
      type: String,
      enum: ['open', 'in_progress', 'completed', 'cancelled'],
      default: 'open',
    },
    client: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Le client est requis'],
    },
    selectedFreelancer: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual pour compter les propositions
ProjectSchema.virtual('proposalsCount', {
  ref: 'Proposal',
  localField: '_id',
  foreignField: 'project',
  count: true,
});

// Index pour améliorer les performances
ProjectSchema.index({ client: 1, status: 1 });
ProjectSchema.index({ status: 1, createdAt: -1 });
ProjectSchema.index({ category: 1 });
ProjectSchema.index({ skills: 1 });
ProjectSchema.index({ 'budget.min': 1, 'budget.max': 1 });

const Project: Model<IProject> = mongoose.models.Project || mongoose.model<IProject>('Project', ProjectSchema);

export default Project;
