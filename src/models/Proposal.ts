import mongoose, { Model, Schema } from 'mongoose';
import { IProposal } from '@/types';

const ProposalSchema = new Schema<IProposal>(
  {
    project: {
      type: Schema.Types.ObjectId,
      ref: 'Project',
      required: [true, 'Le projet est requis'],
    },
    freelancer: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Le freelancer est requis'],
    },
    coverLetter: {
      type: String,
      required: [true, 'La lettre de motivation est requise'],
      maxlength: [2000, 'La lettre ne peut pas dépasser 2000 caractères'],
    },
    proposedPrice: {
      type: Number,
      required: [true, 'Le prix proposé est requis'],
      min: [0, 'Le prix doit être positif'],
    },
    deliveryTime: {
      type: Number,
      required: [true, 'Le délai de livraison est requis'],
      min: [1, 'Le délai doit être au moins 1 jour'],
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected'],
      default: 'pending',
    },
  },
  {
    timestamps: true,
  }
);

// Empêcher un freelancer de soumettre plusieurs propositions au même projet
ProposalSchema.index({ project: 1, freelancer: 1 }, { unique: true });

// Index pour améliorer les performances
ProposalSchema.index({ project: 1, status: 1 });
ProposalSchema.index({ freelancer: 1, status: 1 });
ProposalSchema.index({ createdAt: -1 });

const Proposal: Model<IProposal> = mongoose.models.Proposal || mongoose.model<IProposal>('Proposal', ProposalSchema);

export default Proposal;
