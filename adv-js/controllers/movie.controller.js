const pool = require("../boot/database/db_connect");
const { queryError, success, badRequest } = require("../constants/statusCodes");
const logger = require("../middleware/winston");
const uploadFile = require("../upload/uploadFile");

const addMovie = async (req, res) => {
  const { title, release_date, author } = req.body;
  const { type, poster, backdrop_poster, overview } = req.body;

  // Safeguard parameters validation
  if (!title || !release_date || !author || !type) {
    return res
      .status(400)
      .json({ message: "missing parameters" });
  }

  // Pure 7-parameter query layout
  pool.query(
    `INSERT INTO movies(title, release_date, author, type, poster, backdrop_poster, overview)
      VALUES ($1, $2, $3, $4, $5, $6, $7);`,
    [
      title,
      release_date,
      author,
      type,
      poster,
      backdrop_poster,
      overview
    ],
    (err, rows) => {
      if (err) {
        logger.error(err.stack);
        return res
          .status(500)
          .json({ error: "Exception occured while adding new movie" });
      } else {
        logger.info(rows);
        return res.status(200).json({ message: "Movie added" });
      }
    }
  );
};

const getMovieById = async (req, res) => {
  const { id } = req.params;
  let movieId = parseInt(id);
  if (isNaN(movieId)) {
    return res.status(badRequest).json({ message: "id must be a number" });
  }

  pool.query(
    `SELECT * FROM movies WHERE movie_id = $1`,
    [movieId],
    (err, rows) => {
      if (err) {
        logger.error(err.stack);
        res.status(queryError).json({ error: "Exception occured while fetching movie" });
      } else {
        res.status(success).json({ movie: rows.rows });
      }
    }
  );
};

const getMovieByCategory = async (req, res) => {
  const { category } = req.query;
  pool.query(
    `SELECT * FROM movies WHERE type = $1`,
    [category],
    (err, rows) => {
      if (err) {
        logger.error(err.stack);
        res.status(queryError).json({ error: "Exception occured while fetching movie" });
      } else {
        res.status(success).json({ movies: rows.rows });
      }
    }
  );
};

const getMovies = async (req, res) => {
  const { category } = req.query;
  if (category) {
    getMovieByCategory(req, res);
  } else {
    pool.query(`SELECT * FROM movies;`, (err, rows) => {
      if (err) {
        logger.error(err.stack);
        res.status(queryError).json({ error: "Exception occured while fetching movies" });
      } else {
        const groupedMovies = rows.rows.reduce((acc, movie) => {
          const { type } = movie;
          if (!acc[type]) {
            acc[type] = [];
          }
          acc[type].push(movie);
          return acc;
        }, {});
        res.status(success).json({ movies: groupedMovies });
      }
    });
  }
};

const uploadImage = async (req, res) => {
  const { id } = req.params;
  let movie_id = parseInt(id);
  if (isNaN(movie_id)) {
    return res.status(badRequest).json({ message: "id must be a number" });
  }
  let sql = "UPDATE movies SET poster = $1 WHERE movie_id = $2;";

  if (req.file) {
    let { mimetype } = req.file;
    if (mimetype !== "image/png" && mimetype !== "image/jpeg" && mimetype !== "image/jpg") {
      res.status(badRequest).json({ message: "Please only upload images" });
    } else {
      uploadFile(`${"req.user.id"}/`, req, sql, (response) => {
        if (response.error) {
          res.status(badRequest).json({ error: "Error while uploading image" });
        } else {
          res.status(success).json({ response });
        }
      });
    }
  } else {
    return res.status(400).json({ message: "missing parameters" });
  }
};

module.exports = {
  addMovie,
  getMovieById,
  getMovies,
  uploadImage,
  getMovieByCategory,
};