import mongoose, { Model, Schema } from 'mongoose';
import bcrypt from 'bcryptjs';
import { IUser } from '@/types';

const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, 'Le nom est requis'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "L'email est requis"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Email invalide'],
    },
    password: {
      type: String,
      required: [true, 'Le mot de passe est requis'],
      minlength: [6, 'Le mot de passe doit contenir au moins 6 caractères'],
      select: false, // Ne pas inclure par défaut dans les requêtes
    },
    role: {
      type: String,
      enum: ['client', 'freelancer'],
      required: [true, 'Le rôle est requis'],
    },
    avatar: {
      type: String,
      default: null,
    },
    phone: {
      type: String,
      default: null,
    },
    location: {
      type: String,
      required: [true, 'La localisation est requise'],
    },
    
    // Champs spécifiques Freelancer
    bio: {
      type: String,
      maxlength: [1000, 'La bio ne peut pas dépasser 1000 caractères'],
    },
    skills: {
      type: [String],
      default: [],
    },
    hourlyRate: {
      type: Number,
      min: [0, 'Le tarif horaire doit être positif'],
    },
    experience: {
      type: String,
      maxlength: [2000, "L'expérience ne peut pas dépasser 2000 caractères"],
    },
    portfolio: [
      {
        title: { type: String, required: true },
        url: { type: String, required: true },
        description: { type: String },
      },
    ],
    
    // Champs spécifiques Client
    company: {
      type: String,
    },
    companyDescription: {
      type: String,
      maxlength: [1000, 'La description ne peut pas dépasser 1000 caractères'],
    },
  },
  {
    timestamps: true,
  }
);

// Hash du mot de passe avant sauvegarde
UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password!, salt);
    next();
  } catch (error: any) {
    next(error);
  }
});

// Méthode pour comparer les mots de passe
UserSchema.methods.comparePassword = async function (candidatePassword: string): Promise<boolean> {
  try {
    return await bcrypt.compare(candidatePassword, this.password);
  } catch (error) {
    return false;
  }
};

// Index pour améliorer les performances
// Note: email a déjà un index via { unique: true } dans le schema
UserSchema.index({ role: 1 });
UserSchema.index({ skills: 1 });

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);

export default User;
