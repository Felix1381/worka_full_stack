import mongoose, { Model, Schema } from 'mongoose';
import { IReview } from '@/types';

const ReviewSchema = new Schema<IReview>(
  {
    project: {
      type: Schema.Types.ObjectId,
      ref: 'Project',
      required: [true, 'Le projet est requis'],
    },
    reviewer: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, "L'évaluateur est requis"],
    },
    reviewee: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, "L'évalué est requis"],
    },
    rating: {
      type: Number,
      required: [true, 'La note est requise'],
      min: [1, 'La note minimum est 1'],
      max: [5, 'La note maximum est 5'],
    },
    comment: {
      type: String,
      required: [true, 'Le commentaire est requis'],
      maxlength: [1000, 'Le commentaire ne peut pas dépasser 1000 caractères'],
    },
  },
  {
    timestamps: true,
  }
);

// Un utilisateur ne peut évaluer qu'une seule fois par projet
ReviewSchema.index({ project: 1, reviewer: 1 }, { unique: true });

// Index pour améliorer les performances
ReviewSchema.index({ reviewee: 1, rating: 1 });
ReviewSchema.index({ createdAt: -1 });

const Review: Model<IReview> = mongoose.models.Review || mongoose.model<IReview>('Review', ReviewSchema);

export default Review;
