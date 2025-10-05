import express from 'express';
// import path from 'path';
import postsRouter from './routes/posts.js';
import logger from './middleware/logger.js';
import notFound from './middleware/notFound.js';
import error from './middleware/error.js';

const app = express();
const port = process.env.PORT || 8000;

// app.use(express.static(path.join(__dirname, 'public')));

// app.get('/', (req, res) => {
//   res.sendFile(path.join(__dirname, 'public', 'index.html'));
// });

// app.get('/about', (req, res) => {
//   res.sendFile(path.join(__dirname, 'public', 'about.html'));
// });
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(logger);
app.use('/api/posts', postsRouter);

app.use(notFound);
app.use(error);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

