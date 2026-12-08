require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend is running' });
});

// ============ AUTH ROUTES ============

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email et mot de passe requis' });
    }

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return res.status(401).json({ error: 'Utilisateur non trouvé' });
    }

    if (user.status !== 'ACTIF') {
      return res.status(403).json({ error: 'Compte inactif ou suspendu' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Mot de passe incorrect' });
    }

    await prisma.user.update({
      where: { id: user.id },
      data: { lastLogin: new Date() },
    });

    const { password: _, ...userWithoutPassword } = user;

    res.json({
      user: userWithoutPassword,
      message: 'Connexion réussie',
    });
  } catch (error) {
    console.error('Erreur de connexion:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// ============ CANDIDAT ROUTES ============

app.get('/api/candidats/:matricule', async (req, res) => {
  try {
    const { matricule } = req.params;
    const candidat = await prisma.candidat.findUnique({
      where: { matricule },
      include: {
        resultats: {
          include: {
            exam: true,
            notes: {
              include: {
                matiere: true,
              },
            },
          },
        },
      },
    });

    if (!candidat) {
      return res.status(404).json({ error: 'Candidat non trouvé' });
    }

    res.json({ candidat });
  } catch (error) {
    console.error('Erreur de récupération du candidat:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// ============ EXAM ROUTES ============

app.get('/api/exams', async (req, res) => {
  try {
    const exams = await prisma.exam.findMany({
      where: { published: true },
      include: {
        matieres: true,
      },
      orderBy: {
        datePublication: 'desc',
      },
    });

    res.json({ exams });
  } catch (error) {
    console.error('Erreur de récupération des examens:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

app.get('/api/exams/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const exam = await prisma.exam.findUnique({
      where: { id },
      include: {
        matieres: true,
        resultats: {
          include: {
            candidat: true,
          },
        },
      },
    });

    if (!exam) {
      return res.status(404).json({ error: 'Examen non trouvé' });
    }

    res.json({ exam });
  } catch (error) {
    console.error('Erreur de récupération de l\'examen:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// ============ RESULT ROUTES ============

app.get('/api/results/:codeVerification', async (req, res) => {
  try {
    const { codeVerification } = req.params;
    const result = await prisma.result.findUnique({
      where: { codeVerification },
      include: {
        candidat: true,
        exam: true,
        notes: {
          include: {
            matiere: true,
          },
        },
      },
    });

    if (!result) {
      return res.status(404).json({ error: 'Résultat non trouvé' });
    }

    res.json({ result });
  } catch (error) {
    console.error('Erreur de récupération du résultat:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
