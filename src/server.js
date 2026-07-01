import express from 'express';

const app = express();
const PORT = 3000;

app.post('/usuarios', async (req, res) => {
  await prisma.user.create({
    data: {
      name: req.body.name,
      email: req.body.email,
    }
  });

  res.status(201).json(req.body);
});

app.get('/usuarios', async (req, res) => {
  const users = await prisma.user.findMany();

  res.status(200).json(users);
});

app.put('/usuarios', async (req, res) => {
  await prisma.user.update({
    where: {
      id: req.params.id
    },
    data: {
      name: req.body.name,
      email: req.body.email,
    }
  });

  res.status(201).json(req.body);
});

app.delete('/usuarios', async (req, res) => {
  await prisma.user.delete({
    where: {
      id: req.params.id
    }
  });

  res.status(200).json({ message: 'User deleted successfully' });
});

app.listen(3000);